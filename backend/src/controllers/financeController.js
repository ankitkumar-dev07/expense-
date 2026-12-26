import Transaction from '../models/Transaction.js';
import { Budget, Goal, Recurring } from '../models/Finance.js';
import { transactionSchema } from '../validators/schemas.js';
export async function listTransactions(req, res) {
  const page = Math.max(1, Number(req.query.page) || 1),
    limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));
  const q = { user: req.user.id };
  if (['income', 'expense'].includes(req.query.type)) q.type = req.query.type;
  if (req.query.search)
    q.$or = [
      { description: new RegExp(String(req.query.search).slice(0, 60), 'i') },
      { category: new RegExp(String(req.query.search).slice(0, 60), 'i') },
    ];
  if (req.query.from || req.query.to)
    q.date = {
      ...(req.query.from ? { $gte: new Date(req.query.from) } : {}),
      ...(req.query.to ? { $lte: new Date(req.query.to) } : {}),
    };
  const [items, total] = await Promise.all([
    Transaction.find(q)
      .sort({ date: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    Transaction.countDocuments(q),
  ]);
  res.json({ items, total, page, pages: Math.ceil(total / limit) });
}
export async function createTransaction(req, res) {
  const p = transactionSchema.safeParse(req.body);
  if (!p.success)
    return res.status(400).json({ message: p.error.issues[0].message });
  res
    .status(201)
    .json({ item: await Transaction.create({ ...p.data, user: req.user.id }) });
}
export async function updateTransaction(req, res) {
  const p = transactionSchema.partial().safeParse(req.body);
  if (!p.success)
    return res.status(400).json({ message: 'Invalid transaction' });
  const item = await Transaction.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    p.data,
    { new: true, runValidators: true }
  );
  if (!item) return res.status(404).json({ message: 'Transaction not found' });
  res.json({ item });
}
export async function deleteTransaction(req, res) {
  const item = await Transaction.findOneAndDelete({
    _id: req.params.id,
    user: req.user.id,
  });
  if (!item) return res.status(404).json({ message: 'Transaction not found' });
  res.json({ ok: true });
}
export async function dashboard(req, res) {
  const start = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  const [all, budgets, goals, recurring] = await Promise.all([
    Transaction.find({ user: req.user.id, date: { $gte: start } }).lean(),
    Budget.find({ user: req.user.id }).lean(),
    Goal.find({ user: req.user.id }).lean(),
    Recurring.find({ user: req.user.id, paused: false }).lean(),
  ]);
  const income = all
      .filter((x) => x.type === 'income')
      .reduce((s, x) => s + x.amount, 0),
    expenses = all
      .filter((x) => x.type === 'expense')
      .reduce((s, x) => s + x.amount, 0);
  const categories = {};
  all
    .filter((x) => x.type === 'expense')
    .forEach(
      (x) => (categories[x.category] = (categories[x.category] || 0) + x.amount)
    );
  res.json({
    balance: income - expenses,
    income,
    expenses,
    savingsRate: income ? Math.max(0, ((income - expenses) / income) * 100) : 0,
    transactions: all.slice(0, 8),
    categories,
    budgets,
    goals,
    recurring,
  });
}
export async function listBudgets(req, res) {
  res.json({
    items: await Budget.find({ user: req.user.id }).sort({ createdAt: -1 }),
  });
}
export async function createBudget(req, res) {
  const { name, category, limit, month } = req.body;
  if (!name || !Number.isFinite(Number(limit)) || Number(limit) <= 0)
    return res.status(400).json({ message: 'Valid name and limit required' });
  res.status(201).json({
    item: await Budget.create({
      user: req.user.id,
      name,
      category,
      limit: Number(limit),
      month: month || new Date().toISOString().slice(0, 7),
    }),
  });
}
export async function deleteBudget(req, res) {
  const x = await Budget.findOneAndDelete({
    _id: req.params.id,
    user: req.user.id,
  });
  if (!x) return res.sendStatus(404);
  res.json({ ok: true });
}
export async function listGoals(req, res) {
  res.json({ items: await Goal.find({ user: req.user.id }) });
}
export async function createGoal(req, res) {
  const { name, targetAmount, targetDate } = req.body;
  if (!name || !(Number(targetAmount) > 0))
    return res.status(400).json({ message: 'Valid goal and target required' });
  res.status(201).json({
    item: await Goal.create({
      user: req.user.id,
      name,
      targetAmount: Number(targetAmount),
      targetDate,
    }),
  });
}
export async function contributeGoal(req, res) {
  const amount = Number(req.body.amount);
  if (!(amount > 0))
    return res.status(400).json({ message: 'Contribution must be positive' });
  const g = await Goal.findOne({ user: req.user.id, _id: req.params.id });
  if (!g) return res.sendStatus(404);
  g.currentAmount += amount;
  g.contributions.push({
    amount,
    note: String(req.body.note || '').slice(0, 120),
  });
  await g.save();
  res.json({ item: g });
}
export async function listRecurring(req, res) {
  res.json({ items: await Recurring.find({ user: req.user.id }) });
}
export async function createRecurring(req, res) {
  const { type, amount, category, frequency, nextDate, description } = req.body;
  if (
    !['income', 'expense'].includes(type) ||
    !(Number(amount) > 0) ||
    !['weekly', 'monthly', 'yearly', 'custom'].includes(frequency)
  )
    return res.status(400).json({ message: 'Invalid recurring transaction' });
  res.status(201).json({
    item: await Recurring.create({
      user: req.user.id,
      type,
      amount: Number(amount),
      category,
      frequency,
      nextDate,
      description,
    }),
  });
}
export async function toggleRecurring(req, res) {
  const x = await Recurring.findOne({ user: req.user.id, _id: req.params.id });
  if (!x) return res.sendStatus(404);
  x.paused = !x.paused;
  await x.save();
  res.json({ item: x });
}
export async function settings(req, res) {
  if (req.method === 'GET')
    return res.json({
      currency: req.user.currency,
      timezone: req.user.timezone,
      theme: req.user.theme,
      preferences: req.user.preferences,
    });
  const { currency, timezone, theme, preferences } = req.body;
  if (currency) req.user.currency = String(currency).slice(0, 3);
  if (timezone) req.user.timezone = String(timezone).slice(0, 60);
  if (['light', 'dark', 'rose', 'forest', 'midnight'].includes(theme))
    req.user.theme = theme;
  if (preferences)
    req.user.preferences = { ...req.user.preferences, ...preferences };
  await req.user.save();
  res.json({ ok: true });
}
export async function notifications(req, res) {
  res.json({ items: [] });
}
export async function csv(req, res) {
  const rows = await Transaction.find({ user: req.user.id })
    .sort({ date: -1 })
    .lean();
  const esc = (v) => '"' + String(v ?? '').replaceAll('"', '""') + '"';
  const body = [
    'date,type,category,description,amount',
    ...rows.map((x) =>
      [x.date.toISOString(), x.type, x.category, x.description, x.amount]
        .map(esc)
        .join(',')
    ),
  ].join('\n');
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader(
    'Content-Disposition',
    'attachment; filename="finora-transactions.csv"'
  );
  res.send(body);
}
