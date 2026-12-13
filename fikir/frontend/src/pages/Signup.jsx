import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';
import BrandMark from '../components/BrandMark.jsx';

export default function Signup() {
  const navigate = useNavigate();
  const { signup, loading } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [gradeLevel, setGradeLevel] = useState('12');
  const [targetUniversity, setTargetUniversity] = useState('');
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    const result = await signup({
      name: fullName,
      email,
      password,
      gradeLevel,
      stream: 'Natural Science',
      targetUniversity,
      weakSubjects: [],
    });
    if (!result.success) {
      setError(result.error);
      return;
    }
    setMessage('Account created successfully. Redirecting to login...');
    setTimeout(() => navigate('/login?signup=success'), 900);
  }

  return (
    <div className="flex min-h-screen flex-col bg-white px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-md flex-1">
        <BrandMark className="mx-auto h-14 w-14 rounded-2xl" />
        <h1 className="mt-8 text-center text-3xl font-bold tracking-tight text-neutral-900">
          Create account
        </h1>
        <p className="mt-2 text-center text-sm text-neutral-500">
          Start your free trial and unlock your Natural Science mentor.
        </p>

        <p className="mt-10 text-center text-xs font-semibold uppercase tracking-wide text-neutral-400">
          Sign up with email
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="fullName" className="block text-sm font-semibold text-neutral-900">
              Full name<span className="text-brand-emerald">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              placeholder="Your full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-2 w-full rounded-full border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/30"
            />
          </div>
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
              autoComplete="new-password"
              required
              minLength={8}
              placeholder="Min. 8 character"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full rounded-full border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/30"
            />
          </div>
          <div>
            <label htmlFor="gradeLevel" className="block text-sm font-semibold text-neutral-900">
              Grade Level
            </label>
            <input
              id="gradeLevel"
              name="gradeLevel"
              type="text"
              value={gradeLevel}
              onChange={(e) => setGradeLevel(e.target.value)}
              className="mt-2 w-full rounded-full border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/30"
            />
          </div>
          <div>
            <label htmlFor="targetUniversity" className="block text-sm font-semibold text-neutral-900">
              Target University (optional)
            </label>
            <input
              id="targetUniversity"
              name="targetUniversity"
              type="text"
              placeholder="Addis Ababa University"
              value={targetUniversity}
              onChange={(e) => setTargetUniversity(e.target.value)}
              className="mt-2 w-full rounded-full border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/30"
            />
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

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-indigo-600 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-indigo-700 disabled:opacity-60"
          >
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-neutral-600">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-brand-emerald hover:text-deep-blue">
            Log in
          </Link>
        </p>
      </div>

      <p className="mt-auto pt-10 text-center text-xs text-neutral-400">
        © {new Date().getFullYear()} EUEE Prep. All rights reserved.
      </p>
    </div>
  );
}
