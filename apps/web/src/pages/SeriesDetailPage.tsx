import { useMemo, useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Bookmark,
  Download,
  ExternalLink,
  Link2,
  RefreshCw,
  Search,
  Trash2,
  Unlink,
  X,
} from 'lucide-react';
import type { SourceProviderId, SourceSearchResultDto } from '@danga/shared';
import { api, formatBytes } from '../api/client.js';

export function SeriesDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [chapterFilter, setChapterFilter] = useState<'all' | 'missing' | 'downloaded'>('all');
  const [linkModalOpen, setLinkModalOpen] = useState(false);
  const [linkProvider, setLinkProvider] = useState<SourceProviderId>('weebcentral');
  const [linkQuery, setLinkQuery] = useState('');
  const [linkResults, setLinkResults] = useState<SourceSearchResultDto[]>([]);

  const { data, isLoading } = useQuery({
    queryKey: ['series-detail', id],
    queryFn: () => api.getSeries(id!),
    enabled: Boolean(id),
  });

  const refreshMutation = useMutation({
    mutationFn: () => api.refreshSeries(id!),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['series-detail', id] });
      void queryClient.invalidateQueries({ queryKey: ['series'] });
    },
  });

  const downloadMissingMutation = useMutation({
    mutationFn: () => api.downloadMissingForSeries(id!),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['series-detail', id] });
      void queryClient.invalidateQueries({ queryKey: ['queue'] });
    },
  });

  const toggleSeriesMonitor = useMutation({
    mutationFn: (monitored: boolean) => api.updateSeries(id!, { monitored }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['series-detail', id] });
      void queryClient.invalidateQueries({ queryKey: ['series'] });
    },
  });

  const deleteSeriesMutation = useMutation({
    mutationFn: (deleteFiles: boolean) => api.deleteSeries(id!, deleteFiles),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['series'] });
      navigate('/');
    },
  });

  const downloadChapterMutation = useMutation({
    mutationFn: (chapterId: string) => api.downloadChapter(chapterId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['series-detail', id] });
      void queryClient.invalidateQueries({ queryKey: ['queue'] });
    },
  });

  const toggleChapterMonitor = useMutation({
    mutationFn: ({ chapterId, monitored }: { chapterId: string; monitored: boolean }) =>
      api.updateChapter(chapterId, { monitored }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['series-detail', id] });
    },
  });

  const deleteChapterFileMutation = useMutation({
    mutationFn: (chapterId: string) => api.deleteChapterFile(chapterId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['series-detail', id] });
      void queryClient.invalidateQueries({ queryKey: ['series'] });
    },
  });

  const searchSourceMutation = useMutation({
    mutationFn: ({ provider, q }: { provider: SourceProviderId; q: string }) =>
      api.searchSource(provider, q),
    onSuccess: (res) => setLinkResults(res),
  });

  const linkSourceMutation = useMutation({
    mutationFn: (item: SourceSearchResultDto) =>
      api.linkSource(id!, {
        provider: item.provider,
        externalId: item.externalId,
        externalUrl: item.externalUrl,
        title: item.title,
      }),
    onSuccess: () => {
      setLinkModalOpen(false);
      void queryClient.invalidateQueries({ queryKey: ['series-detail', id] });
    },
  });

  const unlinkSourceMutation = useMutation({
    mutationFn: (sourceId: string) => api.unlinkSource(id!, sourceId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['series-detail', id] });
    },
  });

  const filteredChapters = useMemo(() => {
    const chapters = data?.chapters ?? [];
    if (chapterFilter === 'missing') {
      return chapters.filter((c) => c.status === 'missing' || c.status === 'failed');
    }
    if (chapterFilter === 'downloaded') {
      return chapters.filter((c) => c.status === 'downloaded');
    }
    return chapters;
  }, [data?.chapters, chapterFilter]);

  if (isLoading || !data) {
    return <div className="py-16 text-center text-sm text-zinc-400">Loading series...</div>;
  }

  const { series, sources, chapters } = data;

  const handleOpenLinkModal = () => {
    setLinkQuery(series.title);
    setLinkResults([]);
    setLinkModalOpen(true);
    searchSourceMutation.mutate({ provider: linkProvider, q: series.title });
  };

  const handleSourceSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (linkQuery.trim()) {
      searchSourceMutation.mutate({ provider: linkProvider, q: linkQuery.trim() });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-6 rounded-xl border border-zinc-800 bg-zinc-900/70 p-6 md:flex-row">
        <div className="aspect-[2/3] w-44 shrink-0 overflow-hidden rounded-lg bg-zinc-950">
          <img
            src={`/api/v1/series/${series.id}/cover`}
            alt={series.title}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h1 className="text-2xl font-bold text-zinc-100">{series.title}</h1>
                <p className="mt-1 text-xs text-zinc-400">
                  {series.authors.join(', ') || 'Unknown Author'}
                  {series.year ? ` • ${series.year}` : ''}
                  {` • ${series.status.toUpperCase()}`}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => toggleSeriesMonitor.mutate(!series.monitored)}
                  className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                    series.monitored
                      ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                      : 'border-zinc-700 bg-zinc-950 text-zinc-400'
                  }`}
                >
                  <Bookmark className="h-3.5 w-3.5" />
                  {series.monitored ? 'Monitored' : 'Unmonitored'}
                </button>
                <button
                  onClick={() => refreshMutation.mutate()}
                  disabled={refreshMutation.isPending}
                  className="flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-800"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${refreshMutation.isPending ? 'animate-spin' : ''}`}
                  />
                  Refresh
                </button>
                <button
                  onClick={() => downloadMissingMutation.mutate()}
                  disabled={downloadMissingMutation.isPending}
                  className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-rose-600 to-orange-500 px-3 py-1.5 text-xs font-medium text-white hover:from-rose-500 hover:to-orange-400"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Missing ({series.stats.missingChapters})
                </button>
                <button
                  onClick={() => {
                    if (window.confirm(`Remove "${series.title}" from library?`)) {
                      const withFiles = window.confirm('Also delete downloaded CBZ files on disk?');
                      deleteSeriesMutation.mutate(withFiles);
                    }
                  }}
                  className="rounded-lg border border-red-500/30 bg-red-500/10 p-1.5 text-red-300 hover:bg-red-500/20"
                  title="Delete Series"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <p className="line-clamp-4 text-sm text-zinc-300">
              {series.description || 'No description available.'}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {series.tags.slice(0, 12).map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-zinc-800/90 px-2 py-0.5 text-[11px] text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 border-t border-zinc-800 pt-3 text-xs text-zinc-400">
            <span>
              Folder: <code className="text-zinc-200">{series.folderName}</code>
            </span>
            <span>
              Downloaded: <strong className="text-zinc-200">{series.stats.downloadedChapters}</strong>{' '}
              / {series.stats.totalChapters}
            </span>
            <span>
              Size: <strong className="text-zinc-200">{formatBytes(series.stats.sizeOnDisk)}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Linked Download Sources */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-zinc-200">Linked Sources</h2>
          <button
            onClick={handleOpenLinkModal}
            className="flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-800"
          >
            <Link2 className="h-3.5 w-3.5" />
            Link Source
          </button>
        </div>
        {sources.length === 0 ? (
          <p className="text-xs text-zinc-400">
            No sources linked yet. Link WeebCentral or MangaDex to fetch chapters.
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {sources.map((src) => (
              <div
                key={src.id}
                className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-xs"
              >
                <span className="rounded bg-rose-500/20 px-1.5 py-0.5 font-semibold uppercase text-rose-300">
                  {src.provider}
                </span>
                <span className="max-w-48 truncate text-zinc-200" title={src.title}>
                  {src.title}
                </span>
                <a
                  href={src.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-zinc-400 hover:text-zinc-200"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  onClick={() => unlinkSourceMutation.mutate(src.id)}
                  className="text-zinc-500 hover:text-red-400"
                  title="Unlink source"
                >
                  <Unlink className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Chapters Table */}
      <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 px-4 py-3">
          <h2 className="text-sm font-semibold text-zinc-200">
            Chapters ({chapters.length})
          </h2>
          <div className="flex gap-1 rounded-lg border border-zinc-800 bg-zinc-950 p-0.5 text-xs">
            {(['all', 'missing', 'downloaded'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setChapterFilter(tab)}
                className={`rounded-md px-2.5 py-1 capitalize ${
                  chapterFilter === tab
                    ? 'bg-zinc-800 text-zinc-100'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <table className="w-full text-left text-sm">
          <thead className="border-b border-zinc-800 bg-zinc-950/50 text-xs uppercase text-zinc-400">
            <tr>
              <th className="w-10 px-4 py-2.5">Mon</th>
              <th className="px-4 py-2.5">Chapter</th>
              <th className="px-4 py-2.5">Title</th>
              <th className="px-4 py-2.5">Source</th>
              <th className="px-4 py-2.5">Status</th>
              <th className="px-4 py-2.5">Size</th>
              <th className="px-4 py-2.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/70">
            {filteredChapters.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-xs text-zinc-500">
                  No chapters match this filter.
                </td>
              </tr>
            ) : (
              filteredChapters.map((ch) => (
                <tr key={ch.id} className="hover:bg-zinc-800/30">
                  <td className="px-4 py-2.5">
                    <input
                      type="checkbox"
                      checked={ch.monitored}
                      onChange={(e) =>
                        toggleChapterMonitor.mutate({
                          chapterId: ch.id,
                          monitored: e.target.checked,
                        })
                      }
                      className="h-4 w-4 accent-rose-500"
                    />
                  </td>
                  <td className="px-4 py-2.5 font-mono text-xs text-zinc-200">
                    Ch. {ch.chapterNumber}
                  </td>
                  <td className="max-w-xs truncate px-4 py-2.5 text-zinc-300">
                    {ch.title || '—'}
                  </td>
                  <td className="px-4 py-2.5 text-xs uppercase text-zinc-400">
                    {ch.sourceProvider || '—'}
                  </td>
                  <td className="px-4 py-2.5">
                    <span
                      className={`inline-block rounded px-2 py-0.5 text-xs font-medium capitalize ${
                        ch.status === 'downloaded'
                          ? 'bg-emerald-500/15 text-emerald-300'
                          : ch.status === 'downloading' || ch.status === 'queued'
                            ? 'bg-rose-500/20 text-rose-300'
                            : ch.status === 'failed'
                              ? 'bg-red-500/15 text-red-300'
                              : 'bg-zinc-800 text-zinc-400'
                      }`}
                      title={ch.errorMessage ?? undefined}
                    >
                      {ch.status}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-xs text-zinc-400">
                    {ch.fileSize ? formatBytes(ch.fileSize) : '—'}
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      {ch.status !== 'downloaded' && (
                        <button
                          onClick={() => downloadChapterMutation.mutate(ch.id)}
                          disabled={ch.status === 'queued' || ch.status === 'downloading'}
                          className="rounded border border-zinc-700 px-2 py-1 text-xs text-zinc-200 hover:bg-zinc-800 disabled:opacity-40"
                        >
                          <Download className="h-3.5 w-3.5" />
                        </button>
                      )}
                      {ch.status === 'downloaded' && (
                        <button
                          onClick={() => deleteChapterFileMutation.mutate(ch.id)}
                          className="rounded border border-red-500/30 px-2 py-1 text-xs text-red-300 hover:bg-red-500/10"
                          title="Delete CBZ file"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Link Source Modal */}
      {linkModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-semibold text-zinc-100">Link Download Source</h3>
              <button
                onClick={() => setLinkModalOpen(false)}
                className="rounded p-1 text-zinc-400 hover:bg-zinc-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSourceSearchSubmit} className="mb-4 flex gap-2">
              <select
                value={linkProvider}
                onChange={(e) => setLinkProvider(e.target.value as SourceProviderId)}
                className="rounded-lg border border-zinc-700 bg-zinc-950 px-2.5 py-2 text-xs text-zinc-100"
              >
                <option value="weebcentral">WeebCentral</option>
                <option value="mangadex">MangaDex</option>
              </select>
              <input
                type="text"
                value={linkQuery}
                onChange={(e) => setLinkQuery(e.target.value)}
                className="flex-1 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
              />
              <button
                type="submit"
                disabled={searchSourceMutation.isPending}
                className="flex items-center gap-1 rounded-lg bg-rose-600 px-3 py-2 text-xs font-medium text-white hover:bg-rose-500"
              >
                <Search className="h-3.5 w-3.5" />
                Search
              </button>
            </form>

            <div className="max-h-72 space-y-2 overflow-y-auto">
              {searchSourceMutation.isPending ? (
                <p className="py-6 text-center text-xs text-zinc-400">Searching {linkProvider}...</p>
              ) : linkResults.length === 0 ? (
                <p className="py-6 text-center text-xs text-zinc-500">No source matches found.</p>
              ) : (
                linkResults.map((item) => (
                  <div
                    key={`${item.provider}:${item.externalId}`}
                    className="flex items-center justify-between gap-3 rounded-lg border border-zinc-800 bg-zinc-950 p-3"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-zinc-100">{item.title}</div>
                      <div className="truncate text-xs text-zinc-500">{item.externalUrl}</div>
                    </div>
                    <button
                      onClick={() => linkSourceMutation.mutate(item)}
                      disabled={linkSourceMutation.isPending}
                      className="shrink-0 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-rose-500"
                    >
                      Link
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
