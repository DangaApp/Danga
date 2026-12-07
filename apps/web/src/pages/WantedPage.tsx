import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Download } from 'lucide-react';
import { api } from '../api/client.js';

export function WantedPage() {
  const queryClient = useQueryClient();

  const { data: wanted = [], isLoading } = useQuery({
    queryKey: ['wanted'],
    queryFn: api.listWanted,
  });

  const downloadAllMutation = useMutation({
    mutationFn: api.downloadAllWanted,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['wanted'] });
      void queryClient.invalidateQueries({ queryKey: ['queue'] });
    },
  });

  const downloadOneMutation = useMutation({
    mutationFn: (chapterId: string) => api.downloadChapter(chapterId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['wanted'] });
      void queryClient.invalidateQueries({ queryKey: ['queue'] });
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-100">Wanted</h1>
          <p className="text-sm text-zinc-400">
            Monitored chapters that are missing or failed ({wanted.length})
          </p>
        </div>
        <button
          onClick={() => downloadAllMutation.mutate()}
          disabled={wanted.length === 0 || downloadAllMutation.isPending}
          className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-rose-600 to-orange-500 px-4 py-2 text-sm font-medium text-white hover:from-rose-500 hover:to-orange-400 disabled:opacity-50"
        >
          <Download className="h-4 w-4" />
          Download All Missing
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-zinc-800 bg-zinc-950/60 text-xs uppercase text-zinc-400">
            <tr>
              <th className="px-4 py-3">Series</th>
              <th className="px-4 py-3">Chapter</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Source</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/70">
            {isLoading ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-xs text-zinc-400">
                  Loading wanted chapters...
                </td>
              </tr>
            ) : wanted.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-xs text-zinc-500">
                  All monitored chapters are downloaded.
                </td>
              </tr>
            ) : (
              wanted.map((ch) => (
                <tr key={ch.id} className="hover:bg-zinc-800/30">
                  <td className="px-4 py-3 font-medium">
                    <Link
                      to={`/series/${ch.seriesId}`}
                      className="text-zinc-100 hover:text-rose-400"
                    >
                      {ch.seriesTitle}
                    </Link>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-zinc-300">
                    Ch. {ch.chapterNumber}
                  </td>
                  <td className="max-w-xs truncate px-4 py-3 text-zinc-400">{ch.title || '—'}</td>
                  <td className="px-4 py-3 text-xs uppercase text-zinc-400">
                    {ch.sourceProvider || '—'}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded px-2 py-0.5 text-xs capitalize ${
                        ch.status === 'failed'
                          ? 'bg-red-500/15 text-red-300'
                          : 'bg-zinc-800 text-zinc-400'
                      }`}
                    >
                      {ch.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => downloadOneMutation.mutate(ch.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 px-2.5 py-1 text-xs text-zinc-200 hover:bg-zinc-800"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Grab
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
