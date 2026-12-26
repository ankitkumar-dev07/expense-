import { useEffect, useState } from 'react';
import api from '../services/api';
import { Plus, Download, Trash2 } from 'lucide-react';
const fmt = (n) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(n);
export default function Transactions() {
  const [items, setItems] = useState([]),
    [form, setForm] = useState({
      type: 'expense',
      amount: '',
      category: 'Food',
      description: '',
      date: new Date().toISOString().slice(0, 10),
    }),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(false);
  async function load() {
    try {
      setItems((await api.get('/transactions')).data.items);
    } catch (e) {
      setError('Unable to load transactions.');
    }
  }
  useEffect(() => {
    load();
  }, []);
  async function add(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await api.post('/transactions', form);
      setForm({ ...form, amount: '', description: '' });
      await load();
    } catch (e) {
      setError(e.response?.data?.message || 'Could not save transaction');
    } finally {
      setBusy(false);
    }
  }
  async function remove(id) {
    if (!confirm('Delete this transaction?')) return;
    await api.delete(`/transactions/${id}`);
    load();
  }
  return (
    <>
      <div className="eyebrow">MONEY IN, MONEY OUT</div>
      <h1 className="page-title">Transactions</h1>
      <div className="mt-6 grid gap-5 xl:grid-cols-3">
        <form onSubmit={add} className="panel h-fit p-5">
          <h2 className="section-title">Add transaction</h2>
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
            Amount (₹)
            <input
              className="field"
              type="number"
              min="0.01"
              step="0.01"
              required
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
            Description
            <input
              className="field"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />
          </label>
          <label className="field-label">
            Date
            <input
              className="field"
              type="date"
              required
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </label>
          {error && <p className="text-sm text-red-700">{error}</p>}
          <button disabled={busy} className="primary-btn mt-5 w-full">
            <Plus size={16} />
            {busy ? 'Saving…' : 'Save transaction'}
          </button>
        </form>
        <section className="panel p-5 xl:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="section-title">All transactions</h2>
            <a
              href={`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/transactions/export.csv`}
              className="secondary-btn"
              onClick={async (e) => {
                e.preventDefault();
                try {
                  const r = await api.get('/transactions/export.csv', {
                    responseType: 'blob',
                  });
                  const u = URL.createObjectURL(r.data),
                    a = document.createElement('a');
                  a.href = u;
                  a.download = 'finora-transactions.csv';
                  a.click();
                  URL.revokeObjectURL(u);
                } catch {
                  setError('Export failed');
                }
              }}
            >
              <Download size={15} /> CSV
            </a>
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs text-muted">
                <tr>
                  <th className="py-3">DETAIL</th>
                  <th>DATE</th>
                  <th>AMOUNT</th>
                  <th></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {items.map((t) => (
                  <tr key={t._id}>
                    <td className="py-3">
                      <b>{t.description || t.category}</b>
                      <div className="text-xs text-muted">{t.category}</div>
                    </td>
                    <td>{new Date(t.date).toLocaleDateString()}</td>
                    <td
                      className={
                        t.type === 'income'
                          ? 'text-emerald-700'
                          : 'text-wine-800'
                      }
                    >
                      {t.type === 'income' ? '+' : '−'}
                      {fmt(t.amount)}
                    </td>
                    <td>
                      <button
                        className="icon-button"
                        onClick={() => remove(t._id)}
                        title="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!items.length && (
              <div className="empty-state">No transactions recorded yet.</div>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
