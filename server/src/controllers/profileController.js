import SiteProfile from '../models/SiteProfile.js';

export const DEFAULT_PROFILE = {
  brandName: 'RK DESIGNS',
  brandTagline: 'STRUCTURAL ENGINEERING',
  heroEyebrow: 'Engineering the built world',
  heroTitle: 'Redefining engineering excellence through',
  heroTitleHighlight: 'smarter systems.',
  heroDescription:
    'Structural expertise built around the realities of construction. We connect rigorous engineering, practical execution, and value-driven decisions to move projects forward with confidence.',
  heroNoteTitle: 'DESIGN. COORDINATE. DELIVER.',
  heroNoteSubtitle: 'Built for real-world execution',
  heroImageUrl: '/portfolio/hero.jpg',
  ownerName: 'Dr. Reda Khaled',
  ownerRole: 'Founder · RK Designs',
  ownerBio:
    'RK Designs is a Cairo-based structural engineering partner for engineering firms, contractors, and delivery teams that need clear thinking, dependable production, and an experienced second set of eyes—supporting projects from concept to coordination to construction across Eurocode, ECP, AASHTO, and SBC / ACI.',
  ownerPhotoUrl: '',
  contactHeading: "Let's build a smarter solution.",
  contactDescription:
    "Tell us about your structural engineering needs. We'll start with the project objectives, constraints, and the right technical path forward.",
  contactEmail: process.env.ENQUIRY_TO || 'ahmedbahaa948@gmail.com',
  footerCopy: 'Structural design · Coordination · Construction support',
};

export async function getPublicProfile(_req, res, next) {
  try {
    if (SiteProfile.db.readyState !== 1) {
      return res.json({ success: true, data: DEFAULT_PROFILE });
    }
    let profile = await SiteProfile.findOne({ key: 'main' }).lean();
    if (!profile) {
      profile = await SiteProfile.create({ key: 'main', ...DEFAULT_PROFILE });
    }
    return res.json({ success: true, data: profile });
  } catch (error) {
    return next(error);
  }
}
