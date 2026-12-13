import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';
import BrandMark from '../components/BrandMark.jsx';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    const result = await login({ email, password, remember });
    if (!result.success) {
      setError(result.error);
      return;
    }
    setMessage(result.message || 'Login successful!');
    try {
      const meRes = await fetch('/api/auth/me', { credentials: 'include' });
      const meData = await meRes.json().catch(() => ({}));
      const status = meData.user?.onboardingStatus;
      const next = status === 'completed' ? '/dashboard' : '/onboarding';
      setTimeout(() => navigate(next), 500);
    } catch {
      setTimeout(() => navigate('/onboarding'), 500);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-white px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-md flex-1">
        <BrandMark className="mx-auto h-14 w-14 rounded-2xl" />
        <h1 className="mt-8 text-center text-3xl font-bold tracking-tight text-neutral-900">Login</h1>
        <p className="mt-2 text-center text-sm text-neutral-500">
          See your growth and get mentoring support!
        </p>
        {new URLSearchParams(location.search).get('signup') === 'success' && (
          <p className="mt-4 rounded-2xl bg-emerald-50 px-4 py-3 text-center text-sm text-emerald-800">
            Account created successfully. Please log in.
          </p>
        )}

        <p className="mt-10 text-center text-xs font-semibold uppercase tracking-wide text-neutral-400">
          Sign in with email
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-neutral-900">
              Email<span className="text-brand-emerald">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="mail@website.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-full border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/30"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-neutral-900">
              Password<span className="text-brand-emerald">*</span>
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              minLength={8}
              placeholder="Min. 8 character"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full rounded-full border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/30"
            />
          </div>

          <div className="flex items-center justify-between gap-4 text-sm">
            <label className="flex cursor-pointer items-center gap-2 text-neutral-700">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="h-4 w-4 rounded border-neutral-300 text-brand-emerald focus:ring-brand-emerald"
              />
              Remember me
            </label>
            <a href="#forgot" className="font-medium text-indigo-600 hover:text-indigo-700">
              Forgot password?
            </a>
          </div>

          {error && (
            <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
              {error}
            </p>
          )}
          {message && (
            <p className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800" role="status">
              {message}
            </p>
          )}
          {message && (
            <p className="text-center text-sm text-neutral-500">Redirecting to your workspace...</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-indigo-600 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-indigo-700 disabled:opacity-60"
          >
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-neutral-600">
          Not registered yet?{' '}
          <Link to="/signup" className="font-semibold text-brand-emerald hover:text-deep-blue">
            Create an Account
          </Link>
        </p>
      </div>

      <p className="mt-auto pt-10 text-center text-xs text-neutral-400">
        © {new Date().getFullYear()} EUEE Prep. All rights reserved.
      </p>
    </div>
  );
}
