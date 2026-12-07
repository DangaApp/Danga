export type SeriesStatus = 'ongoing' | 'completed' | 'hiatus' | 'cancelled' | 'unknown';

export type MonitorMode = 'all' | 'future' | 'missing' | 'none';

export type ChapterStatus =
  | 'missing'
  | 'queued'
  | 'downloading'
  | 'downloaded'
  | 'failed'
  | 'skipped';

export type DownloadJobStatus = 'queued' | 'running' | 'completed' | 'failed' | 'cancelled';

export type SourceProviderId = 'weebcentral' | 'mangadex';

export type AuthMode = 'none' | 'forms';

export type WebhookType = 'komga' | 'kavita' | 'generic';

export interface SeriesDto {
  id: string;
  mangadexId: string | null;
  title: string;
  sortTitle: string;
  altTitles: string[];
  description: string;
  status: SeriesStatus;
  year: number | null;
  authors: string[];
  artists: string[];
  tags: string[];
  demographic: string | null;
  contentRating: string | null;
  originalLanguage: string | null;
  coverUrl: string | null;
  coverPath: string | null;
  rootFolder: string;
  folderName: string;
  monitored: boolean;
  monitorMode: MonitorMode;
  preferredLanguage: string;
  preferredSource: SourceProviderId | null;
  lastSyncedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface SeriesStatsDto {
  totalChapters: number;
  monitoredChapters: number;
  downloadedChapters: number;
  missingChapters: number;
  queuedChapters: number;
  failedChapters: number;
  sizeOnDisk: number;
}

export interface SeriesWithStatsDto extends SeriesDto {
  stats: SeriesStatsDto;
}

export interface SeriesSourceDto {
  id: string;
  seriesId: string;
  provider: SourceProviderId;
  externalId: string;
  externalUrl: string;
  title: string;
  priority: number;
  enabled: boolean;
  lastCheckedAt: string | null;
  createdAt: string;
}

export interface ChapterDto {
  id: string;
  seriesId: string;
  chapterNumber: string;
  chapterSort: number;
  volumeNumber: string | null;
  title: string | null;
  language: string;
  scanlationGroup: string | null;
  sourceProvider: SourceProviderId | null;
  externalChapterId: string | null;
  externalUrl: string | null;
  publishedAt: string | null;
  monitored: boolean;
  status: ChapterStatus;
  filePath: string | null;
  fileSize: number | null;
  pageCount: number | null;
  errorMessage: string | null;
  downloadedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface WantedChapterDto extends ChapterDto {
  seriesTitle: string;
}

export interface DownloadJobDto {
  id: string;
  seriesId: string;
  seriesTitle?: string;
  chapterId: string;
  chapterNumber?: string;
  chapterTitle?: string | null;
  provider: SourceProviderId;
  status: DownloadJobStatus;
  progress: number;
  totalPages: number | null;
  downloadedPages: number;
  attempts: number;
  maxAttempts: number;
  errorMessage: string | null;
  startedAt: string | null;
  finishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ActivityLogDto {
  id: string;
  eventType: string;
  level: 'info' | 'warn' | 'error';
  message: string;
  seriesId: string | null;
  chapterId: string | null;
  metadataJson: string | null;
  createdAt: string;
}

export interface WebhookConfigDto {
  id: string;
  name: string;
  type: WebhookType;
  enabled: boolean;
  url: string;
  apiKey?: string;
  username?: string;
  password?: string;
  libraryId?: string;
  onDownload: boolean;
}

export interface NamingSettingsDto {
  seriesFolderTemplate: string;
  chapterFileTemplate: string;
  writeComicInfo: boolean;
  saveSeriesCover: boolean;
}

export interface SourcesSettingsDto {
  preferredLanguage: string;
  sourcePriority: SourceProviderId[];
  enabledSources: SourceProviderId[];
  syncIntervalMinutes: number;
  concurrentChapterDownloads: number;
  concurrentPageDownloads: number;
  usePlaywrightFallback: boolean;
}

export interface AuthSettingsPublicDto {
  mode: AuthMode;
  username: string;
  hasPassword: boolean;
  apiKey: string;
}

export interface AppSettingsDto {
  naming: NamingSettingsDto;
  sources: SourcesSettingsDto;
  auth: AuthSettingsPublicDto;
  webhooks: WebhookConfigDto[];
}

export interface MetadataSearchResultDto {
  mangadexId: string;
  title: string;
  altTitles: string[];
  description: string;
  status: SeriesStatus;
  year: number | null;
  authors: string[];
  artists: string[];
  tags: string[];
  demographic: string | null;
  contentRating: string | null;
  originalLanguage: string | null;
  coverUrl: string | null;
  alreadyInLibrary?: boolean;
  librarySeriesId?: string | null;
}

export interface SourceSearchResultDto {
  provider: SourceProviderId;
  externalId: string;
  externalUrl: string;
  title: string;
  coverUrl: string | null;
  author: string | null;
  status: string | null;
}

export interface SystemStatusDto {
  version: string;
  dialect: 'sqlite' | 'postgresql';
  uptimeSeconds: number;
  configDir: string;
  libraryDir: string;
  playwrightAvailable: boolean;
  playwrightBrowserActive: boolean;
  seriesCount: number;
  chapterCount: number;
  downloadedCount: number;
  queueLength: number;
}

export interface AuthStatusDto {
  authRequired: boolean;
  mode: AuthMode;
  authenticated: boolean;
  needsSetup: boolean;
  username: string | null;
}

export type SseEvent =
  | { type: 'connected'; timestamp: string }
  | { type: 'queue:updated'; jobId?: string }
  | {
      type: 'job:progress';
      jobId: string;
      seriesId: string;
      chapterId: string;
      status: DownloadJobStatus;
      progress: number;
      downloadedPages: number;
      totalPages: number | null;
      errorMessage?: string | null;
    }
  | { type: 'chapter:updated'; seriesId: string; chapterId: string; status: ChapterStatus }
  | { type: 'series:updated'; seriesId: string }
  | { type: 'activity:created'; activity: ActivityLogDto };
