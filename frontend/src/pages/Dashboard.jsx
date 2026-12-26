import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  TrendingUp,
  Plus,
  ArrowRight,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import api from '../services/api';
import StatCard from '../components/StatCard';
const money = (n) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n || 0);
export default function Dashboard() {
  const [data, setData] = useState(null),
    [error, setError] = useState('');
  useEffect(() => {
    api
      .get('/dashboard')
      .then((r) => setData(r.data))
      .catch(() =>
        setError(
          'Could not load your finances. Add transactions after the API is connected.'
        )
      );
  }, []);
  const categories = Object.entries(data?.categories || {}).map(
    ([name, value]) => ({ name, value })
  );
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="eyebrow">YOUR FINANCIAL OVERVIEW</div>
          <h1 className="page-title">Dashboard</h1>
          <p className="text-sm text-muted">
            A thoughtful look at your money this month.
          </p>
        </div>
        <Link to="/app/transactions" className="primary-btn">
          <Plus size={16} /> Add transaction
        </Link>
      </div>
      {error && (
        <div className="mt-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
          {error}
        </div>
      )}
      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Net cash flow"
          value={money(data?.balance)}
          sub="Income minus expenses this month"
          icon={Wallet}
        />
        <StatCard
          label="Income"
          value={money(data?.income)}
          sub="Recorded this month"
          icon={ArrowUpRight}
        />
        <StatCard
          label="Expenses"
          value={money(data?.expenses)}
          sub="Recorded this month"
          icon={ArrowDownRight}
        />
        <StatCard
          label="Savings rate"
          value={`${(data?.savingsRate || 0).toFixed(1)}%`}
          sub="Of recorded income"
          icon={TrendingUp}
        />
      </div>
      <div className="mt-6 grid gap-5 xl:grid-cols-5">
        <section className="panel p-5 xl:col-span-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="section-title">Spending categories</h2>
              <p className="text-xs text-muted">
                Expense distribution this month
              </p>
            </div>
          </div>
          {categories.length ? (
            <div className="mt-4 flex flex-col items-center sm:flex-row">
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Pie
                    data={categories}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={62}
                    outerRadius={92}
                    paddingAngle={3}
                  >
                    {categories.map((x, i) => (
                      <Cell
                        key={x.name}
                        fill={
                          [
                            '#582E3B',
                            '#A66B70',
                            '#D8C2A0',
                            '#8B746B',
                            '#C7A6A0',
                          ][i % 5]
                        }
                      />
                    ))}
                  </Pie>
                  <Tooltip formatter={money} />
                </PieChart>
              </ResponsiveContainer>
              <div className="w-full space-y-3">
                {categories.map((x, i) => (
                  <div key={x.name} className="flex justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <i
                        className="h-2.5 w-2.5 rounded-full"
                        style={{
                          background: [
                            '#582E3B',
                            '#A66B70',
                            '#D8C2A0',
                            '#8B746B',
                            '#C7A6A0',
                          ][i % 5],
                        }}
                      />
                      {x.name}
                    </span>
                    <b>{money(x.value)}</b>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="empty-state">
              Your category breakdown will appear when you record expenses.
            </div>
          )}
        </section>
        <section className="panel p-5 xl:col-span-2">
          <h2 className="section-title">Your next steps</h2>
          <p className="text-xs text-muted">
            Small actions, meaningful progress.
          </p>
          <div className="mt-5 space-y-3">
            {[
              [
                'Record a transaction',
                'Keep your overview up to date',
                '/app/transactions',
              ],
              [
                'Set a monthly budget',
                'Give your spending a clear boundary',
                '/app/budgets',
              ],
              [
                'Create a savings goal',
                'Put a name to what you are saving for',
                '/app/goals',
              ],
              [
                'Ask Finora AI',
                'Explore your financial patterns',
                '/app/assistant',
              ],
            ].map(([a, b, to]) => (
              <Link
                to={to}
                key={a}
                className="flex items-center justify-between rounded-xl bg-ivory p-3 hover:bg-champagne/30"
              >
                <div>
                  <div className="text-sm font-semibold">{a}</div>
                  <div className="mt-1 text-xs text-muted">{b}</div>
                </div>
                <ArrowRight size={16} />
              </Link>
            ))}
          </div>
        </section>
      </div>
      <section className="panel mt-6 p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="section-title">Recent transactions</h2>
            <p className="text-xs text-muted">Your latest activity</p>
          </div>
          <Link
            to="/app/transactions"
            className="text-sm font-bold text-wine-800"
          >
            View all →
          </Link>
        </div>
        {data?.transactions?.length ? (
          <div className="mt-4 divide-y divide-line">
            {data.transactions.map((t) => (
              <div
                key={t._id}
                className="flex items-center justify-between py-3"
              >
                <div>
                  <div className="text-sm font-semibold">
                    {t.description || t.category}
                  </div>
                  <div className="text-xs text-muted">
                    {t.category} ·{' '}
                    {new Date(t.date).toLocaleDateString('en-IN')}
                  </div>
                </div>
                <b
                  className={
                    t.type === 'income' ? 'text-emerald-700' : 'text-wine-800'
                  }
                >
                  {t.type === 'income' ? '+' : '−'}
                  {money(t.amount)}
                </b>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            No transactions yet. Add your first income or expense to get
            started.
          </div>
        )}
      </section>
    </>
  );
}
