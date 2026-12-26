import { useEffect, useState } from 'react';
import api from '../services/api';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
export default function Analytics() {
  const [d, setD] = useState(null);
  useEffect(() => {
    api
      .get('/reports/summary')
      .then((r) => setD(r.data))
      .catch(() => setD({}));
  }, []);
  const data = [
    { name: 'Income', amount: d?.income || 0 },
    { name: 'Expenses', amount: d?.expenses || 0 },
  ];
  return (
    <>
      <div className="eyebrow">UNDERSTAND THE PATTERNS</div>
      <h1 className="page-title">Analytics & reports</h1>
      <div className="panel mt-6 p-5">
        <h2 className="section-title">This month's cash flow</h2>
        <p className="text-xs text-muted">
          Based on your recorded transactions
        </p>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="amount" fill="#582E3B" radius={[7, 7, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-3 flex justify-end">
          <button className="secondary-btn" onClick={() => window.print()}>
            Print / Save PDF
          </button>
        </div>
      </div>
    </>
  );
}
