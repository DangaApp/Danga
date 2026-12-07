import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Check, Plus, Search, X } from 'lucide-react';
import type { MetadataSearchResultDto, MonitorMode, SourceProviderId } from '@danga/shared';
import { api } from '../api/client.js';

export function AddMangaPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<MetadataSearchResultDto[]>([]);
  const [selected, setSelected] = useState<MetadataSearchResultDto | null>(null);
  const [monitored, setMonitored] = useState(true);
  const [monitorMode, setMonitorMode] = useState<MonitorMode>('all');
  const [preferredLanguage, setPreferredLanguage] = useState('en');
  const [preferredSource, setPreferredSource] = useState<SourceProviderId | 'auto'>('auto');
  const [downloadMissing, setDownloadMissing] = useState(false);

  const searchMutation = useMutation({
    mutationFn: (q: string) => api.searchMetadata(q),
    onSuccess: (data) => setResults(data),
  });

  const addMutation = useMutation({
    mutationFn: (mangadexId: string) =>
      api.addSeries({
        mangadexId,
        monitored,
        monitorMode,
        preferredLanguage,
        preferredSource: preferredSource === 'auto' ? null : preferredSource,
        downloadMissingOnAdd: downloadMissing,
      }),
    onSuccess: (res) => {
      void queryClient.invalidateQueries({ queryKey: ['series'] });
      void queryClient.invalidateQueries({ queryKey: ['wanted'] });
      navigate(`/series/${res.series.id}`);
    },
  });

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      searchMutation.mutate(query.trim());
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-100">Add Manga</h1>
        <p className="text-sm text-zinc-400">
          Search MangaDex metadata and link download sources automatically.
        </p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute top-3 left-3.5 h-4 w-4 text-zinc-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by manga title (e.g. Chainsaw Man, Dandadan)..."
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-2.5 pr-4 pl-10 text-sm text-zinc-100 outline-none focus:border-rose-500"
          />
        </div>
        <button
          type="submit"
          disabled={searchMutation.isPending}
          className="rounded-xl bg-gradient-to-r from-rose-600 to-orange-500 px-5 py-2.5 text-sm font-medium text-white transition hover:from-rose-500 hover:to-orange-400 disabled:opacity-50"
        >
          {searchMutation.isPending ? 'Searching...' : 'Search'}
        </button>
      </form>

      {searchMutation.isError && (
        <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-300">
          {searchMutation.error instanceof Error ? searchMutation.error.message : 'Search failed'}
        </div>
      )}

      <div className="space-y-3">
        {results.map((item) => (
          <div
            key={item.mangadexId}
            className="flex gap-4 rounded-xl border border-zinc-800 bg-zinc-900/70 p-4"
          >
            <div className="h-32 w-22 shrink-0 overflow-hidden rounded-lg bg-zinc-950">
              {item.coverUrl && (
                <img src={item.coverUrl} alt={item.title} className="h-full w-full object-cover" />
              )}
            </div>
            <div className="flex min-w-0 flex-1 flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-semibold text-zinc-100">{item.title}</h2>
                  {item.year && (
                    <span className="rounded bg-zinc-800 px-2 py-0.5 text-xs text-zinc-300">
                      {item.year}
                    </span>
                  )}
                  <span className="rounded bg-zinc-800 px-2 py-0.5 text-xs capitalize text-zinc-300">
                    {item.status}
                  </span>
                </div>
                {item.authors.length > 0 && (
                  <p className="mt-0.5 text-xs text-zinc-400">By {item.authors.join(', ')}</p>
                )}
                <p className="mt-2 line-clamp-2 text-xs text-zinc-400">
                  {item.description || 'No synopsis provided.'}
                </p>
              </div>
              <div className="mt-3 flex items-center gap-2">
                {item.alreadyInLibrary && item.librarySeriesId ? (
                  <Link
                    to={`/series/${item.librarySeriesId}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300"
                  >
                    <Check className="h-3.5 w-3.5" />
                    In Library
                  </Link>
                ) : (
                  <button
                    onClick={() => setSelected(item)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-rose-500"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add to Library
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl">
            <div className="mb-4 flex items-start justify-between gap-2">
              <div>
                <h3 className="text-lg font-semibold text-zinc-100">{selected.title}</h3>
                <p className="text-xs text-zinc-400">Configure monitoring & source defaults</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="rounded p-1 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <label className="flex items-center justify-between">
                <span className="text-zinc-300">Monitor Series</span>
                <input
                  type="checkbox"
                  checked={monitored}
                  onChange={(e) => setMonitored(e.target.checked)}
                  className="h-4 w-4 accent-rose-500"
                />
              </label>

              <div>
                <label className="mb-1 block text-xs text-zinc-400">Monitor Mode</label>
                <select
                  value={monitorMode}
                  onChange={(e) => setMonitorMode(e.target.value as MonitorMode)}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-zinc-100"
                >
                  <option value="all">All Chapters</option>
                  <option value="future">Future Chapters Only</option>
                  <option value="missing">Missing Chapters</option>
                  <option value="none">None</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs text-zinc-400">Language</label>
                  <input
                    type="text"
                    value={preferredLanguage}
                    onChange={(e) => setPreferredLanguage(e.target.value)}
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-zinc-100"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-400">Preferred Source</label>
                  <select
                    value={preferredSource}
                    onChange={(e) =>
                      setPreferredSource(e.target.value as SourceProviderId | 'auto')
                    }
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-zinc-100"
                  >
                    <option value="auto">Global Priority</option>
                    <option value="weebcentral">WeebCentral</option>
                    <option value="mangadex">MangaDex</option>
                  </select>
                </div>
              </div>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={downloadMissing}
                  onChange={(e) => setDownloadMissing(e.target.checked)}
                  className="h-4 w-4 accent-rose-500"
                />
                <span className="text-zinc-300">Start downloading missing chapters immediately</span>
              </label>

              {addMutation.isError && (
                <div className="rounded-lg border border-red-500/40 bg-red-500/10 p-2 text-xs text-red-300">
                  {addMutation.error instanceof Error ? addMutation.error.message : 'Add failed'}
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={() => setSelected(null)}
                  className="rounded-lg border border-zinc-700 px-4 py-2 text-sm text-zinc-300 hover:bg-zinc-800"
                >
                  Cancel
                </button>
                <button
                  onClick={() => addMutation.mutate(selected.mangadexId)}
                  disabled={addMutation.isPending}
                  className="rounded-lg bg-gradient-to-r from-rose-600 to-orange-500 px-4 py-2 text-sm font-medium text-white hover:from-rose-500 hover:to-orange-400 disabled:opacity-50"
                >
                  {addMutation.isPending ? 'Adding & Syncing...' : 'Add Series'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
