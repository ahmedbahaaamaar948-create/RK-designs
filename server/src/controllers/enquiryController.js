import nodemailer from 'nodemailer';
import Enquiry from '../models/Enquiry.js';
import SiteProfile from '../models/SiteProfile.js';

const PLACEHOLDER_VALUES = new Set([
  'your-sending-gmail@gmail.com',
  'your-16-character-app-password',
]);

function createMailer() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) return null;
  if (PLACEHOLDER_VALUES.has(SMTP_USER.trim()) || PLACEHOLDER_VALUES.has(SMTP_PASS.trim())) {
    return null;
  }
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

async function resolveEnquiryRecipient() {
  if (SiteProfile.db.readyState === 1) {
    const profile = await SiteProfile.findOne({ key: 'main' }).select('contactEmail').lean();
    if (profile?.contactEmail) return profile.contactEmail;
  }
  return process.env.ENQUIRY_TO || 'ahmedbahaa948@gmail.com';
}

export async function createEnquiry(req, res, next) {
  try {
    const { name, email, company = '', service = '', message } = req.body || {};
    if (typeof name !== 'string' || name.trim().length < 2) {
      return res.status(400).json({ success: false, message: 'Please enter your name.' });
    }
    if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
    }
    if (typeof message !== 'string' || message.trim().length < 10) {
      return res.status(400).json({ success: false, message: 'Please provide a little more detail about your project.' });
    }

    const mailer = createMailer();
    const dbConnected = Enquiry.db.readyState === 1;
    const recipient = await resolveEnquiryRecipient();

    if (!mailer && !dbConnected) {
      return res.status(503).json({
        success: false,
        message: `Enquiry service is not configured yet. Please email ${recipient} directly.`,
      });
    }

    const clean = {
      name: name.trim().slice(0, 120),
      email: email.trim().toLowerCase().slice(0, 254),
      company: String(company).trim().slice(0, 160),
      service: String(service).trim().slice(0, 160),
      message: message.trim().slice(0, 5000),
    };

    let enquiryId;
    if (dbConnected) {
      const enquiry = await Enquiry.create(clean);
      enquiryId = enquiry._id;
    }

    let emailSent = false;
    let emailError = '';
    if (mailer) {
      try {
        await mailer.sendMail({
          from: process.env.MAIL_FROM || process.env.SMTP_USER,
          to: recipient,
          replyTo: clean.email,
          subject: `New RK Designs project enquiry — ${clean.name}`,
          text: `A new project enquiry was submitted on the RK Designs website.\n\nName: ${clean.name}\nEmail: ${clean.email}\nCompany: ${clean.company || 'Not provided'}\nService: ${clean.service || 'Not specified'}\n\nProject details:\n${clean.message}`,
        });
        emailSent = true;
      } catch (mailErr) {
        emailError = mailErr.message;
        console.error('SMTP delivery failed (enquiry saved to database):', mailErr.message);
        if (!dbConnected) {
          return res.status(502).json({
            success: false,
            message: 'Could not send enquiry email right now. Please check SMTP configuration.',
          });
        }
      }
    } else {
      console.warn(`Enquiry stored in MongoDB, but SMTP is not configured; email to ${recipient} skipped.`);
    }

    return res.status(201).json({
      success: true,
      message: emailSent
        ? `Your enquiry has been emailed to ${recipient} and saved.`
        : 'Your enquiry has been saved to the database.',
      data: {
        ...(enquiryId ? { id: enquiryId } : {}),
        recipient,
        emailSent,
        ...(emailError ? { emailError } : {}),
      },
    });
  } catch (error) {
    return next(error);
  }
}
