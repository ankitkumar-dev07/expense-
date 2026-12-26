import { Router } from 'express';
import {
  register,
  login,
  logout,
  refresh,
  me,
} from '../controllers/authController.js';
import { auth } from '../middleware/auth.js';
import * as f from '../controllers/financeController.js';
import { chat } from '../controllers/aiController.js';
import { upload, scanReceipt } from '../controllers/receiptController.js';
const r = Router();
r.post('/auth/register', register);
r.post('/auth/login', login);
r.post('/auth/refresh', refresh);
r.post('/auth/logout', auth, logout);
r.get('/auth/me', auth, me);
r.use(auth);
r.get('/dashboard', f.dashboard);
r.get('/transactions', f.listTransactions);
r.post('/transactions', f.createTransaction);
r.patch('/transactions/:id', f.updateTransaction);
r.delete('/transactions/:id', f.deleteTransaction);
r.get('/transactions/export.csv', f.csv);
r.get('/budgets', f.listBudgets);
r.post('/budgets', f.createBudget);
r.delete('/budgets/:id', f.deleteBudget);
r.get('/goals', f.listGoals);
r.post('/goals', f.createGoal);
r.post('/goals/:id/contributions', f.contributeGoal);
r.get('/recurring', f.listRecurring);
r.post('/recurring', f.createRecurring);
r.patch('/recurring/:id/toggle', f.toggleRecurring);
r.get('/settings', f.settings);
r.patch('/settings', f.settings);
r.get('/notifications', f.notifications);
r.post('/ai/chat', chat);
r.post('/receipts/scan', upload, scanReceipt);
r.get('/reports/summary', f.dashboard);
export default r;
