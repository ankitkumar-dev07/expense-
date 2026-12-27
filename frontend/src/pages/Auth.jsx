import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUser } from '../store/store';
import api from '../services/api';
import { Sparkles, Eye, EyeOff } from 'lucide-react';
export default function Auth({ mode = 'login' }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' }),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(false),
    [show, setShow] = useState(false);
  const nav = useNavigate(),
    dispatch = useDispatch(),
    signup = mode === 'register';
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { data } = await api.post(
        `/auth/${signup ? 'register' : 'login'}`,
        form
      );
      dispatch(setUser(data.user));
      nav('/app');
    } catch (e) {
      setError(
        e.response?.data?.message || 'Unable to connect. Check the API server.'
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-between bg-wine-900 p-14 text-white">
        <div className="flex items-center gap-3 text-2xl font-extrabold">
          <Sparkles className="text-champagne" /> finora.
        </div>
        <div>
          <div className="eyebrow text-champagne">
            A CLEARER VIEW OF YOUR MONEY
          </div>
          <h1 className="mt-5 max-w-lg font-serif text-6xl leading-tight">
            Make every
            <br />
            rupee <i className="text-champagne">count.</i>
          </h1>
          <p className="mt-6 max-w-md text-white/65">
            A thoughtful space to understand your spending, build better habits,
            and move toward what matters.
          </p>
        </div>
        <div className="text-xs text-white/40">
          YOUR MONEY. YOUR INTELLIGENCE. YOUR FUTURE.
        </div>
      </div>
      <div className="flex items-center justify-center p-6">
        <form onSubmit={submit} className="w-full max-w-md">
          <div className="eyebrow">WELCOME TO FINORA</div>
          <h2 className="mt-3 font-serif text-4xl">
            {signup ? 'Create your account' : 'Welcome back'}
          </h2>
          <p className="mt-2 text-sm text-muted">
            {signup
              ? 'Start building a healthier relationship with money.'
              : 'Sign in to your personal finance space.'}
          </p>
          {signup && (
            <label className="field-label">
              Full name
              <input
                className="field"
                required
                minLength="2"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </label>
          )}
          <label className="field-label">
            Email address
            <input
              className="field"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </label>
          <label className="field-label">
            Password
            <span className="relative mt-[0.45rem] block">
              <input
                className="field !mt-0 !pr-12"
                type={show ? 'text' : 'password'}
                required
                minLength="8"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                aria-label={show ? 'Hide password' : 'Show password'}
                className="absolute inset-y-0 right-0 flex items-center px-4 text-muted"
              >
                {show ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </span>
          </label>
          {error && (
            <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}
          <button disabled={busy} className="primary-btn mt-6 w-full">
            {busy ? 'Please wait…' : signup ? 'Create account' : 'Sign in'}
          </button>
          <p className="mt-6 text-center text-sm text-muted">
            {signup ? 'Already have an account?' : 'New to Finora?'}{' '}
            <Link
              className="font-bold text-wine-800"
              to={signup ? '/login' : '/register'}
            >
              {signup ? 'Sign in' : 'Create account'}
            </Link>
          </p>
          <Link to="/" className="mt-8 block text-center text-xs text-muted">
            ← Back to home
          </Link>
        </form>
      </div>
    </div>
  );
}