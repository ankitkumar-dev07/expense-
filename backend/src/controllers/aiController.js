import Transaction from '../models/Transaction.js';
import { Budget, Goal } from '../models/Finance.js';
import { askFinance } from '../services/aiService.js';
import { z } from 'zod';
export async function chat(req, res) {
  const p = z
    .object({ question: z.string().trim().min(3).max(1000) })
    .safeParse(req.body);
  if (!p.success)
    return res
      .status(400)
      .json({ message: 'Enter a question (3–1000 characters)' });
  const [tx, budgets, goals] = await Promise.all([
    Transaction.find({
      user: req.user.id,
      date: { $gte: new Date(Date.now() - 90 * 864e5) },
    })
      .select('type amount category date')
      .lean(),
    Budget.find({ user: req.user.id })
      .select('name category limit month')
      .lean(),
    Goal.find({ user: req.user.id })
      .select('name targetAmount currentAmount')
      .lean(),
  ]);
  try {
    res.json({
      answer: await askFinance(p.data.question, {
        transactions: tx,
        budgets,
        goals,
      }),
    });
  } catch (e) {
    res.status(503).json({
      message:
        'AI service is not configured or currently unavailable. Configure AI settings and try again.',
    });
  }
}
