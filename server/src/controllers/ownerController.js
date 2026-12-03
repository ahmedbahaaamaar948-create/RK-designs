import Project from '../models/Project.js';
import Enquiry from '../models/Enquiry.js';
import SiteProfile from '../models/SiteProfile.js';
import { DEFAULT_PROFILE } from './profileController.js';
import {
  SESSION_COOKIE_NAME,
  createOwnerSessionToken,
  isOwnerAuthenticated,
  safeEqualStrings,
} from '../middleware/ownerAuth.js';

function cookieOptions() {
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  };
}

function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

async function generateUniqueSlug(title, excludeId) {
  const base = slugify(title) || `project-${Date.now()}`;
  let candidate = base;
  let suffix = 2;
  while (await Project.exists({ slug: candidate, ...(excludeId ? { _id: { $ne: excludeId } } : {}) })) {
    candidate = `${base}-${suffix}`;
    suffix += 1;
  }
  return candidate;
}

function normalizeTags(tags) {
  if (Array.isArray(tags)) {
    return tags.map((tag) => String(tag).trim()).filter(Boolean).slice(0, 10);
  }
  if (typeof tags === 'string') {
    return tags.split(',').map((tag) => tag.trim()).filter(Boolean).slice(0, 10);
  }
  return [];
}

function ensureDbConnected(res) {
  if (Project.db.readyState !== 1) {
    res.status(503).json({ success: false, message: 'MongoDB is not connected.' });
    return false;
  }
  return true;
}

export function getOwnerSession(req, res) {
  const configured = Boolean(process.env.OWNER_PASSWORD?.trim());
  return res.json({
    success: true,
    data: {
      configured,
      authenticated: isOwnerAuthenticated(req),
    },
  });
}

export function loginOwner(req, res) {
  const configuredPassword = process.env.OWNER_PASSWORD?.trim();
  if (!configuredPassword) {
    return res.status(503).json({
      success: false,
      message: 'OWNER_PASSWORD is not configured on the server.',
    });
  }
  const { password } = req.body || {};
  if (typeof password !== 'string' || !safeEqualStrings(password, configuredPassword)) {
    return res.status(401).json({ success: false, message: 'Incorrect owner password.' });
  }
  const token = createOwnerSessionToken();
  res.cookie(SESSION_COOKIE_NAME, token, cookieOptions());
  return res.json({ success: true, message: 'Signed in as owner.' });
}

export function logoutOwner(_req, res) {
  res.clearCookie(SESSION_COOKIE_NAME, { path: '/' });
  return res.json({ success: true, message: 'Signed out.' });
}

export async function updateProfile(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return undefined;
    const allowedFields = [
      'brandName',
      'brandTagline',
      'heroEyebrow',
      'heroTitle',
      'heroTitleHighlight',
      'heroDescription',
      'heroNoteTitle',
      'heroNoteSubtitle',
      'heroImageUrl',
      'ownerName',
      'ownerRole',
      'ownerBio',
      'ownerPhotoUrl',
      'contactHeading',
      'contactDescription',
      'contactEmail',
      'footerCopy',
    ];
    const updates = {};
    for (const field of allowedFields) {
      if (typeof req.body?.[field] === 'string') {
        updates[field] = req.body[field].trim();
      }
    }
    if (updates.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(updates.contactEmail)) {
      return res.status(400).json({ success: false, message: 'Please enter a valid contact email address.' });
    }
    const insertDefaults = { key: 'main' };
    for (const [key, value] of Object.entries(DEFAULT_PROFILE)) {
      if (!(key in updates)) insertDefaults[key] = value;
    }
    const profile = await SiteProfile.findOneAndUpdate(
      { key: 'main' },
      { $set: updates, $setOnInsert: insertDefaults },
      { new: true, upsert: true, runValidators: true },
    ).lean();
    return res.json({ success: true, message: 'Profile and page settings updated.', data: profile });
  } catch (error) {
    return next(error);
  }
}

export async function listOwnerProjects(_req, res, next) {
  try {
    if (!ensureDbConnected(res)) return undefined;
    const projects = await Project.find().sort({ featured: -1, createdAt: -1 }).lean();
    return res.json({ success: true, count: projects.length, data: projects });
  } catch (error) {
    return next(error);
  }
}

export async function createOwnerProject(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return undefined;
    const {
      title,
      category,
      location = '',
      description,
      imageUrl = '',
      tags = [],
      featured = false,
      published = true,
    } = req.body || {};

    if (typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({ success: false, message: 'Project title is required.' });
    }
    if (typeof category !== 'string' || !category.trim()) {
      return res.status(400).json({ success: false, message: 'Project category is required.' });
    }
    if (typeof description !== 'string' || !description.trim()) {
      return res.status(400).json({ success: false, message: 'Project description is required.' });
    }

    const slug = await generateUniqueSlug(req.body.slug || title);
    const project = await Project.create({
      title: title.trim(),
      slug,
      category: category.trim(),
      location: String(location).trim(),
      description: description.trim(),
      imageUrl: String(imageUrl).trim(),
      tags: normalizeTags(tags),
      featured: Boolean(featured),
      published: Boolean(published),
    });
    return res.status(201).json({ success: true, message: 'Project created.', data: project });
  } catch (error) {
    return next(error);
  }
}

export async function updateOwnerProject(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return undefined;
    const existing = await Project.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }

    const { title, category, location, description, imageUrl, tags, featured, published } = req.body || {};
    if (typeof title === 'string' && title.trim()) existing.title = title.trim();
    if (typeof category === 'string' && category.trim()) existing.category = category.trim();
    if (typeof location === 'string') existing.location = location.trim();
    if (typeof description === 'string' && description.trim()) existing.description = description.trim();
    if (typeof imageUrl === 'string') existing.imageUrl = imageUrl.trim();
    if (tags !== undefined) existing.tags = normalizeTags(tags);
    if (typeof featured === 'boolean') existing.featured = featured;
    if (typeof published === 'boolean') existing.published = published;
    if (typeof req.body?.slug === 'string' && req.body.slug.trim()) {
      existing.slug = await generateUniqueSlug(req.body.slug, existing._id);
    }

    await existing.save();
    return res.json({ success: true, message: 'Project updated.', data: existing });
  } catch (error) {
    return next(error);
  }
}

export async function deleteOwnerProject(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return undefined;
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }
    return res.json({ success: true, message: 'Project deleted.' });
  } catch (error) {
    return next(error);
  }
}

export async function listOwnerEnquiries(_req, res, next) {
  try {
    if (!ensureDbConnected(res)) return undefined;
    const enquiries = await Enquiry.find().sort({ createdAt: -1 }).lean();
    return res.json({ success: true, count: enquiries.length, data: enquiries });
  } catch (error) {
    return next(error);
  }
}

export async function updateEnquiryStatus(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return undefined;
    const { status } = req.body || {};
    if (!['new', 'in-progress', 'closed'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid enquiry status.' });
    }
    const updated = await Enquiry.findByIdAndUpdate(req.params.id, { status }, { new: true }).lean();
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Enquiry not found.' });
    }
    return res.json({ success: true, data: updated });
  } catch (error) {
    return next(error);
  }
}

export async function deleteOwnerEnquiry(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return undefined;
    const deleted = await Enquiry.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Enquiry not found.' });
    }
    return res.json({ success: true, message: 'Enquiry deleted.' });
  } catch (error) {
    return next(error);
  }
}
