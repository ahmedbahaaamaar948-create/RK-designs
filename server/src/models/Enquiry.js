import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 120 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
  company: { type: String, trim: true, maxlength: 160, default: '' },
  service: { type: String, trim: true, maxlength: 160, default: '' },
  message: { type: String, required: true, trim: true, minlength: 10, maxlength: 5000 },
  status: { type: String, enum: ['new', 'in-progress', 'closed'], default: 'new' },
}, { timestamps: true });

export default mongoose.model('Enquiry', enquirySchema);