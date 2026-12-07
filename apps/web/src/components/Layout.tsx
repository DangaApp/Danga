import { NavLink, Outlet } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Activity,
  Download,
  Library,
  LogOut,
  PlusCircle,
  Settings,
} from 'lucide-react';
import { api } from '../api/client.js';
import squareLogo from '../assets/square_transparent.png';

export function Layout({ authEnabled }: { authEnabled: boolean }) {
  const queryClient = useQueryClient();
  const { data: status } = useQuery({
    queryKey: ['system-status'],
    queryFn: api.getSystemStatus,
    refetchInterval: 30_000,
  });

  const logoutMutation = useMutation({
    mutationFn: api.logout,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['auth-status'] });
    },
  });

  const navItems = [
    { to: '/', label: 'Library', icon: Library },
    { to: '/add', label: 'Add Manga', icon: PlusCircle },
    { to: '/wanted', label: 'Wanted', icon: Download },
    {
      to: '/activity',
      label: 'Activity',
      icon: Activity,
      badge: status && status.queueLength > 0 ? status.queueLength : undefined,
    },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex min-h-screen bg-[#0c0a10] text-zinc-100">
      <aside className="flex w-60 shrink-0 flex-col border-r border-zinc-800/80 bg-[#13101a]/90">
        <div className="flex items-center gap-3 border-b border-zinc-800/80 px-4 py-3.5">
          <img
            src={squareLogo}
            alt="Danga"
            className="h-10 w-10 shrink-0 object-contain drop-shadow-[0_0_12px_rgba(244,63,94,0.35)]"
          />
          <div>
            <div className="bg-gradient-to-r from-orange-400 via-rose-500 to-pink-400 bg-clip-text text-lg font-bold tracking-tight text-transparent">
              Danga
            </div>
            <div className="text-[11px] text-zinc-400">Manga Manager</div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-rose-500/15 text-rose-300'
                      : 'text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-200'
                  }`
                }
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </span>
                {item.badge !== undefined && (
                  <span className="rounded-full bg-gradient-to-r from-rose-600 to-orange-500 px-2 py-0.5 text-[11px] font-semibold text-white">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-zinc-800/80 p-3 text-xs text-zinc-500">
          {status && (
            <div className="mb-2 space-y-1 px-2">
              <div className="flex justify-between">
                <span>DB</span>
                <span className="font-mono text-zinc-300">{status.dialect}</span>
              </div>
              <div className="flex justify-between">
                <span>Series</span>
                <span className="text-zinc-300">{status.seriesCount}</span>
              </div>
              <div className="flex justify-between">
                <span>Playwright</span>
                <span className={status.playwrightAvailable ? 'text-emerald-400' : 'text-amber-400'}>
                  {status.playwrightAvailable ? 'Ready' : 'Missing'}
                </span>
              </div>
            </div>
          )}
          {authEnabled && (
            <button
              onClick={() => logoutMutation.mutate()}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-zinc-400 transition hover:bg-zinc-800 hover:text-zinc-200"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          )}
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-7xl p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
