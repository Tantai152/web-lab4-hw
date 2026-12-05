import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  age: { type: Number, required: true, min: 18 },
  role: { type: String, required: true, trim: true },
  bio: { type: String, required: true, trim: true },
  tags: { type: [String], default: [] },
  compatibilityHint: { type: String, default: '' },
});

export default mongoose.model('Profile', profileSchema);
