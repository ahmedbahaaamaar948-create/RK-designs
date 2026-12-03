import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 140 },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  category: { type: String, required: true, trim: true, maxlength: 80 },
  location: { type: String, trim: true, maxlength: 100, default: '' },
  description: { type: String, required: true, trim: true, maxlength: 2500 },
  imageUrl: { type: String, trim: true, default: '' },
  tags: [{ type: String, trim: true, maxlength: 50 }],
  featured: { type: Boolean, default: false },
  published: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.model('Project', projectSchema);