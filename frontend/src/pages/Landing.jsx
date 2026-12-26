import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  ChartNoAxesCombined,
  Wallet,
  Target,
} from 'lucide-react';
export default function Landing() {
  return (
    <div className="min-h-screen overflow-hidden">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2 text-xl font-extrabold text-wine-900">
          <Sparkles /> finora.
        </div>
        <div className="flex gap-3">
          <Link to="/login" className="secondary-btn">
            Sign in
          </Link>
          <Link to="/register" className="primary-btn">
            Get started <ArrowRight size={16} />
          </Link>
        </div>
      </nav>
      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <div className="eyebrow">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-wine-500" />{' '}
            FINANCIAL CLARITY, REIMAGINED
          </div>
          <h1 className="mt-6 font-serif text-5xl leading-[1.08] text-wine-900 sm:text-6xl lg:text-7xl">
            Your money.
            <br />
            Your <i className="text-wine-500">intelligence.</i>
            <br />
            Your future.
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-8 text-muted">
            A calmer, smarter way to understand your finances. Bring your
            spending, goals, and plans into one beautifully clear view.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/register" className="primary-btn px-6 py-3">
              Start your journey <ArrowRight size={17} />
            </Link>
            <a href="#features" className="secondary-btn px-6 py-3">
              Explore features
            </a>
          </div>
          <div className="mt-10 flex items-center gap-3 text-sm text-muted">
            <ShieldCheck size={18} className="text-wine-500" /> Private by
            design. Your financial data stays yours.
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-8 rounded-full bg-champagne/25 blur-3xl" />
          <div className="relative rounded-[2rem] border border-line bg-card p-6 shadow-2xl shadow-wine-900/10">
            <div className="flex justify-between">
              <div>
                <div className="text-xs text-muted">FINANCIAL OVERVIEW</div>
                <div className="mt-2 font-serif text-3xl">
                  A clearer picture.
                </div>
              </div>
              <div className="rounded-xl bg-ivory p-3 text-wine-800">
                <ChartNoAxesCombined />
              </div>
            </div>
            <div className="mt-8 rounded-2xl bg-wine-900 p-6 text-white">
              <div className="text-xs text-white/55">YOUR FINANCIAL SPACE</div>
              <div className="mt-2 font-serif text-3xl">Built around you.</div>
              <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/15">
                <div className="h-full w-2/3 rounded-full bg-champagne" />
              </div>
              <div className="mt-2 flex justify-between text-xs text-white/55">
                <span>Track today</span>
                <span>Plan tomorrow</span>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-ivory p-4">
                <Wallet className="text-wine-700" />
                <div className="mt-3 font-semibold">Spend mindfully</div>
                <div className="mt-1 text-xs text-muted">
                  See where it goes.
                </div>
              </div>
              <div className="rounded-2xl bg-ivory p-4">
                <Target className="text-wine-700" />
                <div className="mt-3 font-semibold">Save purposefully</div>
                <div className="mt-1 text-xs text-muted">Make goals real.</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="features" className="bg-wine-900 px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="eyebrow text-champagne">
            ONE SPACE. BETTER DECISIONS.
          </div>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl">
            Everything you need to feel more in control.
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              [
                'Your complete picture',
                'Income, expenses, budgets and savings in one connected view.',
              ],
              [
                'Goals with momentum',
                'Turn long-term plans into visible, manageable progress.',
              ],
              [
                'Intelligence that helps',
                'Ask questions about your own financial activity and uncover patterns.',
              ],
            ].map(([a, b]) => (
              <div
                key={a}
                className="rounded-2xl border border-white/15 bg-white/5 p-6"
              >
                <Sparkles className="text-champagne" />
                <h3 className="mt-5 text-xl font-semibold">{a}</h3>
                <p className="mt-3 text-sm leading-6 text-white/60">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <footer className="px-6 py-8 text-center text-xs text-muted">
        © {new Date().getFullYear()} Finora AI. Your Money. Your Intelligence.
        Your Future.
      </footer>
    </div>
  );
}
