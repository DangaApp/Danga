import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Grid, List, Plus, RefreshCw, Search } from 'lucide-react';
import { api, formatBytes } from '../api/client.js';

export function LibraryPage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const { data: seriesList = [], isLoading } = useQuery({
    queryKey: ['series'],
    queryFn: api.listSeries,
  });

  const refreshAllMutation = useMutation({
    mutationFn: api.refreshAllSeries,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['series'] });
      void queryClient.invalidateQueries({ queryKey: ['wanted'] });
      void queryClient.invalidateQueries({ queryKey: ['queue'] });
    },
  });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return seriesList.filter((s) => {
      if (statusFilter === 'monitored' && !s.monitored) return false;
      if (statusFilter === 'unmonitored' && s.monitored) return false;
      if (statusFilter === 'ongoing' && s.status !== 'ongoing') return false;
      if (statusFilter === 'completed' && s.status !== 'completed') return false;
      if (q && !s.title.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [seriesList, search, statusFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-100">Library</h1>
          <p className="text-sm text-zinc-400">
            {seriesList.length} {seriesList.length === 1 ? 'series' : 'series'} tracked
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => refreshAllMutation.mutate()}
            disabled={refreshAllMutation.isPending}
            className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm font-medium text-zinc-200 transition hover:bg-zinc-800 disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${refreshAllMutation.isPending ? 'animate-spin' : ''}`} />
            Refresh All
          </button>
          <Link
            to="/add"
            className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-rose-600 to-orange-500 px-3.5 py-2 text-sm font-medium text-white transition hover:from-rose-500 hover:to-orange-400"
          >
            <Plus className="h-4 w-4" />
            Add Manga
          </Link>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900/60 p-3">
        <div className="relative min-w-64 flex-1">
          <Search className="absolute top-2.5 left-3 h-4 w-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Filter library..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-zinc-800 bg-zinc-950 py-1.5 pr-3 pl-9 text-sm text-zinc-100 outline-none focus:border-rose-500"
          />
        </div>
        <div className="flex items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-sm text-zinc-200 outline-none focus:border-rose-500"
          >
            <option value="all">All Series</option>
            <option value="monitored">Monitored</option>
            <option value="unmonitored">Unmonitored</option>
            <option value="ongoing">Ongoing</option>
            <option value="completed">Completed</option>
          </select>
          <div className="flex overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 ${viewMode === 'grid' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-500 hover:text-zinc-300'}`}
              title="Poster Grid"
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-2 ${viewMode === 'table' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-500 hover:text-zinc-300'}`}
              title="Table View"
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="py-16 text-center text-sm text-zinc-400">Loading library...</div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-800 py-16 text-center">
          <p className="text-sm text-zinc-400">
            {seriesList.length === 0
              ? 'Your manga library is empty.'
              : 'No series match the current filter.'}
          </p>
          {seriesList.length === 0 && (
            <Link
              to="/add"
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-rose-600 to-orange-500 px-4 py-2 text-sm font-medium text-white hover:from-rose-500 hover:to-orange-400"
            >
              <Plus className="h-4 w-4" />
              Add your first manga
            </Link>
          )}
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filtered.map((s) => {
            const total = s.stats.monitoredChapters || s.stats.totalChapters;
            const pct = total > 0 ? Math.round((s.stats.downloadedChapters / total) * 100) : 0;
            return (
              <Link
                key={s.id}
                to={`/series/${s.id}`}
                className="group overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 transition hover:border-rose-500/60"
              >
                <div className="relative aspect-[2/3] w-full overflow-hidden bg-zinc-950">
                  <img
                    src={`/api/v1/series/${s.id}/cover`}
                    alt={s.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span
                    className={`absolute top-2 right-2 rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase ${
                      s.monitored
                        ? 'bg-emerald-500/80 text-zinc-950'
                        : 'bg-zinc-800/90 text-zinc-300'
                    }`}
                  >
                    {s.monitored ? 'Monitored' : 'Paused'}
                  </span>
                </div>
                <div className="space-y-2 p-3">
                  <div className="truncate text-sm font-semibold text-zinc-100" title={s.title}>
                    {s.title}
                  </div>
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span className="capitalize">{s.status}</span>
                    <span>
                      {s.stats.downloadedChapters}/{total} ch
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                    <div
                      className={`h-full transition-all ${
                        pct === 100 && total > 0
                          ? 'bg-emerald-500'
                          : 'bg-gradient-to-r from-rose-500 to-orange-400'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-zinc-800 bg-zinc-950/60 text-xs text-zinc-400 uppercase">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Monitored</th>
                <th className="px-4 py-3">Chapters</th>
                <th className="px-4 py-3">Size on Disk</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/70">
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-zinc-800/40">
                  <td className="px-4 py-3 font-medium">
                    <Link to={`/series/${s.id}`} className="text-zinc-100 hover:text-rose-400">
                      {s.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3 capitalize text-zinc-300">{s.status}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded px-2 py-0.5 text-xs ${
                        s.monitored
                          ? 'bg-emerald-500/15 text-emerald-300'
                          : 'bg-zinc-800 text-zinc-400'
                      }`}
                    >
                      {s.monitored ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-zinc-300">
                    {s.stats.downloadedChapters} / {s.stats.totalChapters}
                  </td>
                  <td className="px-4 py-3 text-zinc-400">{formatBytes(s.stats.sizeOnDisk)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
