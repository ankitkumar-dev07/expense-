import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  Target,
  Repeat,
  ChartNoAxesCombined,
  MessageCircle,
  Settings,
  LogOut,
  Sparkles,
  Menu,
} from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { clearUser } from '../store/store';
import api from '../services/api';
import { useRef, useState } from 'react';
const links = [
  ['Overview', '/app', LayoutDashboard],
  ['Transactions', '/app/transactions', ArrowLeftRight],
  ['Budgets', '/app/budgets', Wallet],
  ['Goals', '/app/goals', Target],
  ['Recurring', '/app/recurring', Repeat],
  ['Analytics', '/app/analytics', ChartNoAxesCombined],
  ['AI Assistant', '/app/assistant', MessageCircle],
  ['Settings', '/app/settings', Settings],
];
export default function AppLayout() {
  const user = useSelector((s) => s.auth.user);
  const dispatch = useDispatch(),
    nav = useNavigate();
  const [open, setOpen] = useState(false);
  // menu ko left swipe karke band karne ke liye
  const startX = useRef(null);
  function onTouchStart(e) {
    startX.current = e.touches[0].clientX;
  }
  function onTouchEnd(e) {
    if (startX.current === null) return;
    if (startX.current - e.changedTouches[0].clientX > 60) setOpen(false);
    startX.current = null;
  }
  async function logout() {
    try {
      await api.post('/auth/logout');
    } finally {
      dispatch(clearUser());
      nav('/login');
    }
  }
  return (
    <div className="min-h-screen md:flex">
      {/* menu ke bahar tap karne par band */}
      {open && (
        <div
          className="fixed inset-0 z-20 bg-black/40 md:hidden touch-none"
          onClick={() => setOpen(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        />
      )}
      <aside
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className={`${open ? 'translate-x-0 visible' : '-translate-x-full invisible'} md:translate-x-0 md:visible transition-all duration-300 flex fixed md:static top-0 left-0 z-30 w-64 h-screen overflow-y-auto flex-col bg-wine-900 text-white p-5`}
      >
        <div className="flex items-center gap-3 px-2 py-3">
          <div className="rounded-xl bg-champagne text-wine-900 p-2">
            <Sparkles size={20} />
          </div>
          <div>
            <div className="font-extrabold tracking-wide">
              finora<span className="text-champagne">.</span>
            </div>
            <div className="text-[10px] tracking-[.2em] text-white/55">
              YOUR FINANCIAL COMPANION
            </div>
          </div>
        </div>
        <div className="mt-9 mb-3 px-3 text-[10px] uppercase tracking-[.2em] text-white/45">
          Workspace
        </div>
        <nav className="space-y-1">
          {links.map(([label, to, Icon]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/app'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${isActive ? 'bg-white/15 text-champagne' : 'text-white/70 hover:bg-white/10 hover:text-white'}`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto rounded-2xl bg-white/10 p-4">
          <div className="text-xs text-white/55">
            Your Money. Your Intelligence.
          </div>
          <div className="mt-1 font-serif text-lg">Your future, in focus.</div>
        </div>
      </aside>
      <main className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-line bg-card/95 px-5 backdrop-blur md:px-8">
          <button className="md:hidden" onClick={() => setOpen(!open)}>
            <Menu />
          </button>
          <div>
            <div className="text-xs text-muted">PERSONAL FINANCE</div>
            <div className="font-semibold">
              Welcome back, {user?.name?.split(' ')[0] || 'there'}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-muted sm:block">
              {user?.email}
            </span>
            <button onClick={logout} className="icon-button" title="Sign out">
              <LogOut size={18} />
            </button>
          </div>
        </header>
        <div className="p-4 md:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}