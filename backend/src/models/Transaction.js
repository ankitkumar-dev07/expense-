import mongoose from 'mongoose';
const schema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    type: { type: String, enum: ['income', 'expense'], required: true },
    amount: { type: Number, required: true, min: 0.01 },
    category: { type: String, required: true, trim: true },
    description: { type: String, trim: true, maxLength: 240 },
    date: { type: Date, default: Date.now, index: true },
    notes: { type: String, maxLength: 1000 },
    tags: [String],
    receiptUrl: String,
    recurring: { type: Boolean, default: false },
  },
  { timestamps: true }
);
schema.index({ user: 1, date: -1 });
export default mongoose.model('Transaction', schema);
