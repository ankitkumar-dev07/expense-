import mongoose from 'mongoose';
const budget = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
    name: String,
    category: String,
    limit: { type: Number, min: 0 },
    month: String,
  },
  { timestamps: true }
);
const goal = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
    name: String,
    targetAmount: Number,
    currentAmount: { type: Number, default: 0 },
    targetDate: Date,
    contributions: [
      { amount: Number, note: String, date: { type: Date, default: Date.now } },
    ],
  },
  { timestamps: true }
);
const recurring = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
    type: { type: String, enum: ['income', 'expense'] },
    amount: Number,
    category: String,
    description: String,
    frequency: {
      type: String,
      enum: ['weekly', 'monthly', 'yearly', 'custom'],
    },
    nextDate: Date,
    paused: { type: Boolean, default: false },
    intervalDays: Number,
  },
  { timestamps: true }
);
export const Budget = mongoose.model('Budget', budget);
export const Goal = mongoose.model('Goal', goal);
export const Recurring = mongoose.model('Recurring', recurring);
