import { useEffect, useState } from 'react';
import api from '../services/api';
export default function Settings() {
  const [s, setS] = useState({
      currency: 'INR',
      timezone: 'Asia/Kolkata',
      theme: 'light',
    }),
    [saved, setSaved] = useState(false);
  useEffect(() => {
    api
      .get('/settings')
      .then((r) => setS(r.data))
      .catch(() => {});
  }, []);
  async function save(e) {
    e.preventDefault();
    await api.patch('/settings', s);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }
  return (
    <>
      <div className="eyebrow">YOUR SPACE, YOUR PREFERENCES</div>
      <h1 className="page-title">Settings</h1>
      <form onSubmit={save} className="panel mt-6 max-w-2xl p-6">
        <h2 className="section-title">Preferences</h2>
        <label className="field-label">
          Currency
          <select
            className="field"
            value={s.currency}
            onChange={(e) => setS({ ...s, currency: e.target.value })}
          >
            {['INR', 'USD', 'EUR', 'GBP'].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label className="field-label">
          Timezone
          <input
            className="field"
            value={s.timezone}
            onChange={(e) => setS({ ...s, timezone: e.target.value })}
          />
        </label>
        <label className="field-label">
          Theme
          <select
            className="field"
            value={s.theme}
            onChange={(e) => setS({ ...s, theme: e.target.value })}
          >
            {[
              ['light', 'Light'],
              ['dark', 'Dark'],
              ['rose', 'Rose'],
              ['forest', 'Forest'],
              ['midnight', 'Midnight'],
            ].map(([v, l]) => (
              <option value={v} key={v}>
                {l}
              </option>
            ))}
          </select>
        </label>
        <button className="primary-btn mt-5">Save preferences</button>
        {saved && <span className="ml-3 text-sm text-emerald-700">Saved.</span>}
      </form>
      <div className="panel mt-5 max-w-2xl p-6">
        <h2 className="section-title">Privacy & security</h2>
        <p className="mt-2 text-sm text-muted">
          Your password is stored as a bcrypt hash. Authentication cookies are
          HttpOnly. For account deletion, contact the service administrator
          until self-service deletion is enabled.
        </p>
      </div>
    </>
  );
}
