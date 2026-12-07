import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { RotateCcw, Trash2, XCircle } from 'lucide-react';
import { api } from '../api/client.js';

export function ActivityPage() {
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<'queue' | 'history'>('queue');

  const { data: queue = [] } = useQuery({
    queryKey: ['queue'],
    queryFn: api.listQueue,
  });

  const { data: activity = [] } = useQuery({
    queryKey: ['activity'],
    queryFn: api.listActivity,
  });

  const cancelMutation = useMutation({
    mutationFn: api.cancelJob,
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: ['queue'] }),
  });

  const retryMutation = useMutation({
    mutationFn: api.retryJob,
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: ['queue'] }),
  });

  const clearMutation = useMutation({
    mutationFn: api.clearFinishedJobs,
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: ['queue'] }),
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-100">Activity</h1>
          <p className="text-sm text-zinc-400">Live download queue and event history.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border border-zinc-800 bg-zinc-900 p-1 text-xs">
            <button
              onClick={() => setTab('queue')}
              className={`rounded-md px-3 py-1.5 font-medium ${
                tab === 'queue' ? 'bg-rose-600 text-white' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Queue ({queue.length})
            </button>
            <button
              onClick={() => setTab('history')}
              className={`rounded-md px-3 py-1.5 font-medium ${
                tab === 'history' ? 'bg-rose-600 text-white' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              History ({activity.length})
            </button>
          </div>
          {tab === 'queue' && (
            <button
              onClick={() => clearMutation.mutate()}
              className="flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-xs text-zinc-300 hover:bg-zinc-800"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear Finished
            </button>
          )}
        </div>
      </div>

      {tab === 'queue' ? (
        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-zinc-800 bg-zinc-950/60 text-xs uppercase text-zinc-400">
              <tr>
                <th className="px-4 py-3">Series / Chapter</th>
                <th className="px-4 py-3">Source</th>
                <th className="px-4 py-3">Progress</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/70">
              {queue.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-xs text-zinc-500">
                    Download queue is empty.
                  </td>
                </tr>
              ) : (
                queue.map((job) => (
                  <tr key={job.id} className="hover:bg-zinc-800/30">
                    <td className="px-4 py-3">
                      <Link
                        to={`/series/${job.seriesId}`}
                        className="font-medium text-zinc-100 hover:text-rose-400"
                      >
                        {job.seriesTitle || job.seriesId}
                      </Link>
                      <div className="text-xs text-zinc-400">
                        Ch. {job.chapterNumber ?? '?'}
                        {job.chapterTitle ? ` — ${job.chapterTitle}` : ''}
                      </div>
                      {job.errorMessage && (
                        <div className="mt-1 text-xs text-red-400">{job.errorMessage}</div>
                      )}
                    </td>
                    <td className="px-4 py-3 text-xs uppercase text-zinc-400">{job.provider}</td>
                    <td className="w-48 px-4 py-3">
                      <div className="mb-1 flex justify-between text-xs text-zinc-400">
                        <span>{job.progress}%</span>
                        <span>
                          {job.totalPages
                            ? `${job.downloadedPages}/${job.totalPages} pgs`
                            : 'Pending'}
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-zinc-800">
                        <div
                          className={`h-full transition-all ${
                            job.status === 'failed'
                              ? 'bg-red-500'
                              : job.status === 'completed'
                                ? 'bg-emerald-500'
                                : 'bg-gradient-to-r from-rose-500 to-orange-400'
                          }`}
                          style={{ width: `${job.progress}%` }}
                        />
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded px-2 py-0.5 text-xs capitalize ${
                          job.status === 'completed'
                            ? 'bg-emerald-500/15 text-emerald-300'
                            : job.status === 'running' || job.status === 'queued'
                              ? 'bg-rose-500/20 text-rose-300'
                              : job.status === 'failed'
                                ? 'bg-red-500/15 text-red-300'
                                : 'bg-zinc-800 text-zinc-400'
                        }`}
                      >
                        {job.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex gap-1.5">
                        {(job.status === 'queued' || job.status === 'running') && (
                          <button
                            onClick={() => cancelMutation.mutate(job.id)}
                            className="rounded border border-zinc-700 p-1 text-zinc-300 hover:bg-zinc-800"
                            title="Cancel"
                          >
                            <XCircle className="h-4 w-4" />
                          </button>
                        )}
                        {(job.status === 'failed' || job.status === 'cancelled') && (
                          <button
                            onClick={() => retryMutation.mutate(job.id)}
                            className="rounded border border-zinc-700 p-1 text-zinc-300 hover:bg-zinc-800"
                            title="Retry"
                          >
                            <RotateCcw className="h-4 w-4" />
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
      ) : (
        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-zinc-800 bg-zinc-950/60 text-xs uppercase text-zinc-400">
              <tr>
                <th className="px-4 py-3">Time</th>
                <th className="px-4 py-3">Event</th>
                <th className="px-4 py-3">Message</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/70">
              {activity.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-4 py-10 text-center text-xs text-zinc-500">
                    No activity recorded yet.
                  </td>
                </tr>
              ) : (
                activity.map((item) => (
                  <tr key={item.id} className="hover:bg-zinc-800/30">
                    <td className="whitespace-nowrap px-4 py-3 text-xs text-zinc-500">
                      {new Date(item.createdAt).toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-[11px] ${
                          item.level === 'error'
                            ? 'bg-red-500/15 text-red-300'
                            : item.level === 'warn'
                              ? 'bg-amber-500/15 text-amber-300'
                              : 'bg-zinc-800 text-zinc-300'
                        }`}
                      >
                        {item.eventType}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-zinc-200">{item.message}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
