import mongoose from 'mongoose';

const siteProfileSchema = new mongoose.Schema({
  key: { type: String, default: 'main', unique: true },
  brandName: { type: String, trim: true, maxlength: 80, default: 'RK DESIGNS' },
  brandTagline: { type: String, trim: true, maxlength: 100, default: 'STRUCTURAL ENGINEERING' },
  heroEyebrow: { type: String, trim: true, maxlength: 120, default: 'Engineering the built world' },
  heroTitle: { type: String, trim: true, maxlength: 160, default: 'Redefining engineering excellence through' },
  heroTitleHighlight: { type: String, trim: true, maxlength: 100, default: 'smarter systems.' },
  heroDescription: {
    type: String,
    trim: true,
    maxlength: 600,
    default: 'Structural expertise built around the realities of construction. We connect rigorous engineering, practical execution, and value-driven decisions to move projects forward with confidence.',
  },
  heroNoteTitle: { type: String, trim: true, maxlength: 120, default: 'DESIGN. COORDINATE. DELIVER.' },
  heroNoteSubtitle: { type: String, trim: true, maxlength: 120, default: 'Built for real-world execution' },
  heroImageUrl: { type: String, trim: true, maxlength: 500, default: '' },
  ownerName: { type: String, trim: true, maxlength: 120, default: '' },
  ownerRole: { type: String, trim: true, maxlength: 140, default: '' },
  ownerBio: { type: String, trim: true, maxlength: 1200, default: '' },
  ownerPhotoUrl: { type: String, trim: true, maxlength: 500, default: '' },
  contactHeading: { type: String, trim: true, maxlength: 160, default: "Let's build a smarter solution." },
  contactDescription: {
    type: String,
    trim: true,
    maxlength: 600,
    default: "Tell us about your structural engineering needs. We'll start with the project objectives, constraints, and the right technical path forward.",
  },
  contactEmail: { type: String, trim: true, lowercase: true, maxlength: 254, default: 'ahmedbahaa948@gmail.com' },
  footerCopy: {
    type: String,
    trim: true,
    maxlength: 200,
    default: 'Structural design · Coordination · Construction support',
  },
}, { timestamps: true });

export default mongoose.model('SiteProfile', siteProfileSchema);
