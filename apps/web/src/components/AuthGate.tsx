import { useState, type FormEvent } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Lock } from 'lucide-react';
import type { AuthStatusDto } from '@danga/shared';
import { api } from '../api/client.js';
import wideLogo from '../assets/wide_transparent.png';

export function AuthGate({ authStatus }: { authStatus: AuthStatusDto }) {
  const queryClient = useQueryClient();
  const [username, setUsername] = useState(authStatus.username ?? 'admin');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: async () => {
      if (authStatus.needsSetup) {
        return api.setupAuth(username, password);
      }
      return api.login(username, password);
    },
    onSuccess: () => {
      setError(null);
      void queryClient.invalidateQueries({ queryKey: ['auth-status'] });
    },
    onError: (err) => {
      setError(err instanceof Error ? err.message : 'Authentication failed');
    },
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    mutation.mutate();
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0c0a10] p-4">
      <div className="w-full max-w-sm rounded-xl border border-zinc-800 bg-[#14111c] p-6 shadow-2xl">
        <div className="mb-6 space-y-2.5 text-center">
          <div className="rounded-lg bg-white/95 px-4 py-2.5 shadow-sm">
            <img src={wideLogo} alt="Danga" className="mx-auto h-14 w-auto object-contain" />
          </div>
          <p className="text-xs text-zinc-400">
            {authStatus.needsSetup ? 'Create admin account' : 'Sign in to continue'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-400">Username</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-rose-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-400">Password</label>
            <input
              type="password"
              required
              minLength={4}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-rose-500"
            />
          </div>

          {error && (
            <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-300">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={mutation.isPending}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-rose-600 to-orange-500 px-4 py-2 text-sm font-medium text-white transition hover:from-rose-500 hover:to-orange-400 disabled:opacity-50"
          >
            <Lock className="h-4 w-4" />
            {mutation.isPending
              ? 'Signing in...'
              : authStatus.needsSetup
                ? 'Save Credentials & Sign In'
                : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
