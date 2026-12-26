import { useEffect, useState } from 'react';
import api from '../services/api';
import { Plus } from 'lucide-react';
export function Budgets() {
  const [items, setItems] = useState([]),
    [form, setForm] = useState({ name: '', category: '', limit: '' });
  async function load() {
    setItems((await api.get('/budgets')).data.items);
  }
  useEffect(() => {
    load();
  }, []);
  async function add(e) {
    e.preventDefault();
    await api.post('/budgets', form);
    setForm({ name: '', category: '', limit: '' });
    load();
  }
  return (
    <>
      <div className="eyebrow">SPEND WITH INTENTION</div>
      <h1 className="page-title">Budgets</h1>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        <form onSubmit={add} className="panel p-5">
          <h2 className="section-title">Create budget</h2>
          {[
            ['name', 'Budget name'],
            ['category', 'Category'],
            ['limit', 'Monthly limit (₹)'],
          ].map(([k, l]) => (
            <label key={k} className="field-label">
              {l}
              <input
                className="field"
                required
                type={k === 'limit' ? 'number' : 'text'}
                value={form[k]}
                onChange={(e) => setForm({ ...form, [k]: e.target.value })}
              />
            </label>
          ))}
          <button className="primary-btn mt-4 w-full">
            <Plus size={16} /> Create budget
          </button>
        </form>
        <div className="space-y-3 md:col-span-2">
          {items.map((x) => (
            <div key={x._id} className="panel p-5">
              <div className="flex justify-between">
                <div className="font-semibold">{x.name}</div>
                <b>₹{x.limit.toLocaleString('en-IN')}</b>
              </div>
              <div className="mt-1 text-xs text-muted">
                {x.category || 'All categories'} · {x.month}
              </div>
              <div className="mt-4 h-2 rounded-full bg-ivory">
                <div className="h-full w-0 rounded-full bg-wine-700" />
              </div>
              <p className="mt-2 text-xs text-muted">
                Budget created · transaction usage is reflected in dashboard
                analytics.
              </p>
            </div>
          ))}
          {!items.length && (
            <div className="panel empty-state">
              No budgets yet. Create your first monthly spending limit.
            </div>
          )}
        </div>
      </div>
    </>
  );
}
export function Goals() {
  const [items, setItems] = useState([]),
    [form, setForm] = useState({ name: '', targetAmount: '', targetDate: '' });
  async function load() {
    setItems((await api.get('/goals')).data.items);
  }
  useEffect(() => {
    load();
  }, []);
  async function add(e) {
    e.preventDefault();
    await api.post('/goals', form);
    setForm({ name: '', targetAmount: '', targetDate: '' });
    load();
  }
  async function contribute(id) {
    const amount = prompt('Contribution amount (₹)');
    if (amount && Number(amount) > 0) {
      await api.post(`/goals/${id}/contributions`, { amount });
      load();
    }
  }
  return (
    <>
      <div className="eyebrow">MAKE ROOM FOR WHAT MATTERS</div>
      <h1 className="page-title">Savings goals</h1>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        <form onSubmit={add} className="panel h-fit p-5">
          <h2 className="section-title">New goal</h2>
          <label className="field-label">
            Goal name
            <input
              className="field"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>
          <label className="field-label">
            Target amount (₹)
            <input
              className="field"
              type="number"
              min="1"
              required
              value={form.targetAmount}
              onChange={(e) =>
                setForm({ ...form, targetAmount: e.target.value })
              }
            />
          </label>
          <label className="field-label">
            Target date
            <input
              className="field"
              type="date"
              value={form.targetDate}
              onChange={(e) => setForm({ ...form, targetDate: e.target.value })}
            />
          </label>
          <button className="primary-btn mt-4 w-full">
            <Plus size={16} /> Create goal
          </button>
        </form>
        <div className="space-y-4 md:col-span-2">
          {items.map((g) => (
            <div className="panel p-5" key={g._id}>
              <div className="flex justify-between">
                <div className="font-semibold">{g.name}</div>
                <button
                  className="text-sm font-bold text-wine-800"
                  onClick={() => contribute(g._id)}
                >
                  + Add funds
                </button>
              </div>
              <div className="mt-2 text-sm text-muted">
                ₹{g.currentAmount.toLocaleString('en-IN')} of ₹
                {g.targetAmount.toLocaleString('en-IN')}
              </div>
              <div className="mt-3 h-2 rounded-full bg-ivory">
                <div
                  className="h-full rounded-full bg-wine-700"
                  style={{
                    width: `${Math.min(100, (g.currentAmount / g.targetAmount) * 100)}%`,
                  }}
                />
              </div>
              <div className="mt-2 text-xs text-muted">
                {Math.round((g.currentAmount / g.targetAmount) * 100)}% complete
              </div>
            </div>
          ))}
          {!items.length && (
            <div className="panel empty-state">
              Your savings goals will appear here.
            </div>
          )}
        </div>
      </div>
    </>
  );
}
export function Recurring() {
  const [items, setItems] = useState([]),
    [form, setForm] = useState({
      type: 'expense',
      amount: '',
      category: '',
      frequency: 'monthly',
      nextDate: '',
      description: '',
    });
  async function load() {
    setItems((await api.get('/recurring')).data.items);
  }
  useEffect(() => {
    load();
  }, []);
  async function add(e) {
    e.preventDefault();
    await api.post('/recurring', form);
    load();
  }
  async function toggle(id) {
    await api.patch(`/recurring/${id}/toggle`);
    load();
  }
  return (
    <>
      <div className="eyebrow">PLAN AHEAD</div>
      <h1 className="page-title">Recurring transactions</h1>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        <form className="panel p-5" onSubmit={add}>
          <h2 className="section-title">Add recurring</h2>
          <label className="field-label">
            Type
            <select
              className="field"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </label>
          <label className="field-label">
            Amount
            <input
              className="field"
              type="number"
              required
              min="1"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
            />
          </label>
          <label className="field-label">
            Category
            <input
              className="field"
              required
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
          </label>
          <label className="field-label">
            Frequency
            <select
              className="field"
              value={form.frequency}
              onChange={(e) => setForm({ ...form, frequency: e.target.value })}
            >
              {['weekly', 'monthly', 'yearly', 'custom'].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label className="field-label">
            Next date
            <input
              className="field"
              type="date"
              required
              value={form.nextDate}
              onChange={(e) => setForm({ ...form, nextDate: e.target.value })}
            />
          </label>
          <button className="primary-btn mt-4 w-full">Save schedule</button>
        </form>
        <div className="space-y-3 md:col-span-2">
          {items.map((x) => (
            <div
              className="panel flex items-center justify-between p-5"
              key={x._id}
            >
              <div>
                <b>{x.description || x.category}</b>
                <div className="text-xs text-muted">
                  {x.frequency} · ₹{x.amount} · next{' '}
                  {new Date(x.nextDate).toLocaleDateString()}
                </div>
              </div>
              <button className="secondary-btn" onClick={() => toggle(x._id)}>
                {x.paused ? 'Resume' : 'Pause'}
              </button>
            </div>
          ))}
          {!items.length && (
            <div className="panel empty-state">
              No recurring transactions yet.
            </div>
          )}
        </div>
      </div>
    </>
  );
}
