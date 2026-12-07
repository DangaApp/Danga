import type {
  ActivityLogDto,
  AppSettingsDto,
  AuthStatusDto,
  ChapterDto,
  DownloadJobDto,
  MetadataSearchResultDto,
  MonitorMode,
  SeriesSourceDto,
  SeriesWithStatsDto,
  SourceProviderId,
  SourceSearchResultDto,
  SystemStatusDto,
  WantedChapterDto,
  WebhookConfigDto,
} from '@danga/shared';

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  if (init?.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  const res = await fetch(`/api/v1${path}`, {
    ...init,
    headers,
    credentials: 'include',
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: res.statusText }));
    const message =
      typeof body?.error === 'string' ? body.error : JSON.stringify(body?.error ?? res.statusText);
    throw new ApiError(res.status, message);
  }
  return (await res.json()) as T;
}

export const api = {
  // System & Auth
  getSystemStatus: () => request<SystemStatusDto>('/system/status'),
  getAuthStatus: () => request<AuthStatusDto>('/auth/status'),
  setupAuth: (username: string, password: string) =>
    request<{ ok: boolean }>('/auth/setup', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),
  login: (username: string, password: string) =>
    request<{ ok: boolean }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),
  logout: () => request<{ ok: boolean }>('/auth/logout', { method: 'POST' }),

  // Search
  searchMetadata: (q: string) =>
    request<MetadataSearchResultDto[]>(`/metadata/search?q=${encodeURIComponent(q)}`),
  searchSource: (provider: SourceProviderId, q: string) =>
    request<SourceSearchResultDto[]>(`/sources/${provider}/search?q=${encodeURIComponent(q)}`),

  // Series
  listSeries: () => request<SeriesWithStatsDto[]>('/series'),
  getSeries: (id: string) =>
    request<{ series: SeriesWithStatsDto; sources: SeriesSourceDto[]; chapters: ChapterDto[] }>(
      `/series/${id}`,
    ),
  addSeries: (payload: {
    mangadexId: string;
    monitored: boolean;
    monitorMode: MonitorMode;
    preferredLanguage: string;
    preferredSource: SourceProviderId | null;
    downloadMissingOnAdd: boolean;
  }) =>
    request<{ series: SeriesWithStatsDto }>('/series', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateSeries: (
    id: string,
    payload: {
      monitored?: boolean;
      monitorMode?: MonitorMode;
      preferredLanguage?: string;
      preferredSource?: SourceProviderId | null;
    },
  ) =>
    request<SeriesWithStatsDto>(`/series/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  deleteSeries: (id: string, deleteFiles = false) =>
    request<{ ok: boolean }>(`/series/${id}?deleteFiles=${deleteFiles}`, { method: 'DELETE' }),
  refreshSeries: (id: string) =>
    request<{ series: SeriesWithStatsDto; sources: SeriesSourceDto[]; chapters: ChapterDto[] }>(
      `/series/${id}/refresh`,
      { method: 'POST' },
    ),
  refreshAllSeries: () =>
    request<{ refreshedSeries: number; queuedChapters: number }>('/series/refresh-all', {
      method: 'POST',
    }),
  downloadMissingForSeries: (id: string) =>
    request<{ queuedCount: number }>(`/series/${id}/download-missing`, { method: 'POST' }),
  linkSource: (
    seriesId: string,
    payload: {
      provider: SourceProviderId;
      externalId: string;
      externalUrl: string;
      title: string;
    },
  ) =>
    request<SeriesSourceDto>(`/series/${seriesId}/sources`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  unlinkSource: (seriesId: string, sourceId: string) =>
    request<{ ok: boolean }>(`/series/${seriesId}/sources/${sourceId}`, { method: 'DELETE' }),

  // Chapters
  updateChapter: (id: string, payload: { monitored?: boolean; status?: 'missing' | 'skipped' }) =>
    request<ChapterDto>(`/chapters/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  downloadChapter: (id: string) =>
    request<DownloadJobDto>(`/chapters/${id}/download`, { method: 'POST' }),
  deleteChapterFile: (id: string) =>
    request<ChapterDto>(`/chapters/${id}/file`, { method: 'DELETE' }),

  // Wanted & Queue & Activity
  listWanted: () => request<WantedChapterDto[]>('/wanted'),
  downloadAllWanted: () => request<{ queuedCount: number }>('/wanted/download-all', { method: 'POST' }),
  listQueue: () => request<DownloadJobDto[]>('/queue'),
  cancelJob: (jobId: string) => request<DownloadJobDto>(`/queue/${jobId}/cancel`, { method: 'POST' }),
  retryJob: (jobId: string) => request<DownloadJobDto>(`/queue/${jobId}/retry`, { method: 'POST' }),
  clearFinishedJobs: () => request<{ removed: number }>('/queue/completed', { method: 'DELETE' }),
  listActivity: () => request<ActivityLogDto[]>('/activity'),

  // Settings
  getSettings: () => request<AppSettingsDto>('/settings'),
  updateSettings: (payload: Record<string, unknown>) =>
    request<AppSettingsDto>('/settings', {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  regenerateApiKey: () =>
    request<{ apiKey: string }>('/settings/regenerate-api-key', { method: 'POST' }),
  previewNaming: (payload: { seriesFolderTemplate: string; chapterFileTemplate: string }) =>
    request<{ folder: string; file: string; fullRelativePath: string }>('/settings/naming-preview', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  testWebhook: (webhook: WebhookConfigDto) =>
    request<{ webhookId: string; name: string; ok: boolean; statusCode?: number; message: string }>(
      '/settings/webhooks/test',
      {
        method: 'POST',
        body: JSON.stringify(webhook),
      },
    ),
};

export function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  const idx = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const val = bytes / 1024 ** idx;
  return `${val.toFixed(idx === 0 ? 0 : 1)} ${units[idx]}`;
}
