import { useState, type FormEvent } from 'react';
import { AlertCircle, ArrowLeft, Loader2, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getSupabaseClient, isSupabaseConfigured } from '../../lib/supabase';

interface AdminLoginProps {
  onSuccess: () => void;
  authError?: string | null;
}

export function AdminLogin({ onSuccess, authError }: AdminLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(authError ?? null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const client = getSupabaseClient();
    if (!client) {
      setError(
        'Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env first.',
      );
      return;
    }

    if (!email.trim() || !password) {
      setError('Please enter your administrator email and password.');
      return;
    }

    setLoading(true);
    const { data, error: signInError } = await client.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoading(false);

    if (signInError || !data.user) {
      setError(signInError?.message ?? 'Invalid credentials.');
      return;
    }

    onSuccess();
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-[#09090b] bg-architectural-grid px-4 py-12 text-zinc-100">
      <div className="mx-auto w-full max-w-md border border-white/[0.12] bg-[#0c0c10] p-7 sm:p-9">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center border border-white/15 bg-zinc-900 font-mono text-xs font-bold">
              MJ
            </span>
            <div>
              <h1 className="font-display text-lg font-bold text-zinc-50">Admin Console</h1>
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                Supabase Auth · Role Restricted
              </p>
            </div>
          </div>
          <Lock className="h-4 w-4 text-zinc-400" />
        </div>

        {!isSupabaseConfigured && (
          <div className="mt-5 flex items-start gap-2.5 border border-amber-400/25 bg-amber-400/[0.06] px-3.5 py-3 text-xs text-amber-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <span>
              Supabase environment variables are missing. See{' '}
              <code className="font-mono">SUPABASE_SETUP.md</code> to configure your project.
            </span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="mohitjindal.dev@gmail.com"
              className="w-full border border-white/[0.12] bg-[#09090b] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-200 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full border border-white/[0.12] bg-[#09090b] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-200 focus:outline-none"
            />
          </div>

          {(error || authError) && (
            <div
              role="alert"
              className="flex items-start gap-2 border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error ?? authError}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 bg-zinc-50 px-5 py-3 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 disabled:opacity-60 cursor-pointer"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>{loading ? 'Authenticating...' : 'Sign In to Admin Panel'}</span>
          </button>
        </form>

        <p className="mt-5 border-t border-white/[0.08] pt-4 text-[11px] leading-relaxed text-zinc-500">
          Public admin registration is disabled. Accounts must be created in Supabase Auth and
          assigned <code className="font-mono text-zinc-300">role = &apos;admin&apos;</code> in{' '}
          <code className="font-mono text-zinc-300">public.profiles</code>.
        </p>

        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Public Website</span>
        </Link>
      </div>
    </div>
  );
}
