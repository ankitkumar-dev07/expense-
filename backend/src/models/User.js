import mongoose from 'mongoose';
const schema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxLength: 80 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: { type: String, required: true, select: false },
    refreshTokenHash: { type: String, select: false },
    currency: { type: String, default: 'INR' },
    timezone: { type: String, default: 'Asia/Kolkata' },
    theme: { type: String, default: 'light' },
    preferences: {
      type: mongoose.Schema.Types.Mixed,
      default: { notifications: true },
    },
  },
  { timestamps: true }
);
export default mongoose.model('User', schema);
