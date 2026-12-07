import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import type {
  ChapterDto,
  MonitorMode,
  SeriesDto,
  SeriesSourceDto,
  SourceProviderId,
} from '@danga/shared';
import type { AppConfig } from '../config.js';
import type { Repositories } from '../db/repositories.js';
import type { AppEventBus } from '../events/eventBus.js';
import { renderSeriesFolderName } from '../packager/naming.js';
import type { MangaDexMetadataProvider } from '../providers/metadata/mangadex.js';
import type { SourceRegistry } from '../providers/sources/registry.js';
import type { SourceChapterEntry } from '../providers/sources/types.js';
import type { SettingsService } from '../settings/settingsService.js';

export function buildSortTitle(title: string): string {
  return title
    .trim()
    .replace(/^(the|a|an)\s+/i, '')
    .toLowerCase();
}

function shouldMonitorChapter(mode: MonitorMode, isNewChapterOnSync: boolean): boolean {
  if (mode === 'all') return true;
  if (mode === 'none') return false;
  if (mode === 'future') return isNewChapterOnSync;
  // 'missing' monitors existing & new chapters
  return true;
}

export class SeriesService {
  constructor(
    private readonly repos: Repositories,
    private readonly config: AppConfig,
    private readonly settings: SettingsService,
    private readonly mangadex: MangaDexMetadataProvider,
    private readonly sourceRegistry: SourceRegistry,
    private readonly eventBus: AppEventBus,
  ) {}

  async logActivity(options: {
    eventType: string;
    level?: 'info' | 'warn' | 'error';
    message: string;
    seriesId?: string | null;
    chapterId?: string | null;
    metadata?: Record<string, unknown>;
  }): Promise<void> {
    const activity = await this.repos.activity.insert({
      id: crypto.randomUUID(),
      eventType: options.eventType,
      level: options.level ?? 'info',
      message: options.message,
      seriesId: options.seriesId ?? null,
      chapterId: options.chapterId ?? null,
      metadataJson: options.metadata ? JSON.stringify(options.metadata) : null,
      createdAt: new Date().toISOString(),
    });
    this.eventBus.emit({ type: 'activity:created', activity });
  }

  async addFromMangaDex(input: {
    mangadexId: string;
    monitored?: boolean;
    monitorMode?: MonitorMode;
    preferredLanguage?: string;
    preferredSource?: SourceProviderId | null;
    rootFolder?: string;
    folderName?: string;
  }): Promise<{ series: SeriesDto; sources: SeriesSourceDto[]; chapters: ChapterDto[] }> {
    const existing = await this.repos.series.getByMangadexId(input.mangadexId);
    if (existing) {
      throw new Error(`Series is already in library: ${existing.title}`);
    }

    const meta = await this.mangadex.getMangaDetails(input.mangadexId);
    const naming = await this.settings.getNaming();
    const sourcesSettings = await this.settings.getSources();
    const now = new Date().toISOString();
    const id = crypto.randomUUID();

    const rootFolder = path.resolve(input.rootFolder || this.config.libraryDir);
    const folderName =
      input.folderName?.trim() ||
      renderSeriesFolderName(naming.seriesFolderTemplate, meta.title, meta.year);

    let coverPath: string | null = null;
    if (meta.coverUrl) {
      const dest = path.join(this.config.coversDir, `${id}.jpg`);
      coverPath = await this.mangadex.downloadCover(meta.coverUrl, dest);
      if (naming.saveSeriesCover && coverPath) {
        const seriesCoverDest = path.join(rootFolder, folderName, 'cover.jpg');
        await fs.mkdir(path.dirname(seriesCoverDest), { recursive: true });
        await fs.copyFile(coverPath, seriesCoverDest).catch(() => undefined);
      }
    }

    const series = await this.repos.series.insert({
      id,
      mangadexId: meta.mangadexId,
      title: meta.title,
      sortTitle: buildSortTitle(meta.title),
      altTitlesJson: JSON.stringify(meta.altTitles),
      description: meta.description,
      status: meta.status,
      year: meta.year,
      authorsJson: JSON.stringify(meta.authors),
      artistsJson: JSON.stringify(meta.artists),
      tagsJson: JSON.stringify(meta.tags),
      demographic: meta.demographic,
      contentRating: meta.contentRating,
      originalLanguage: meta.originalLanguage,
      coverUrl: meta.coverUrl,
      coverPath,
      rootFolder,
      folderName,
      monitored: input.monitored ?? true,
      monitorMode: input.monitorMode ?? 'all',
      preferredLanguage: input.preferredLanguage || sourcesSettings.preferredLanguage,
      preferredSource: input.preferredSource ?? null,
      lastSyncedAt: null,
      createdAt: now,
      updatedAt: now,
    });

    // Always link MangaDex as a source
    const priorityMap = new Map(sourcesSettings.sourcePriority.map((p, idx) => [p, idx]));
    await this.repos.sources.upsert({
      id: crypto.randomUUID(),
      seriesId: series.id,
      provider: 'mangadex',
      externalId: meta.mangadexId,
      externalUrl: `https://mangadex.org/title/${meta.mangadexId}`,
      title: meta.title,
      priority: priorityMap.get('mangadex') ?? 10,
      enabled: sourcesSettings.enabledSources.includes('mangadex'),
      lastCheckedAt: null,
      createdAt: now,
    });

    // Try auto-matching WeebCentral if enabled
    if (sourcesSettings.enabledSources.includes('weebcentral')) {
      const match = await this.sourceRegistry.findBestMatch('weebcentral', [
        meta.title,
        ...meta.altTitles.slice(0, 3),
      ]);
      if (match) {
        await this.repos.sources.upsert({
          id: crypto.randomUUID(),
          seriesId: series.id,
          provider: 'weebcentral',
          externalId: match.externalId,
          externalUrl: match.externalUrl,
          title: match.title,
          priority: priorityMap.get('weebcentral') ?? 0,
          enabled: true,
          lastCheckedAt: null,
          createdAt: now,
        });
      }
    }

    await this.logActivity({
      eventType: 'series.added',
      message: `Added series "${series.title}"`,
      seriesId: series.id,
    });

    const synced = await this.refreshSeries(series.id, { initialSync: true });
    return synced;
  }

  async refreshSeries(
    seriesId: string,
    options: { initialSync?: boolean } = {},
  ): Promise<{ series: SeriesDto; sources: SeriesSourceDto[]; chapters: ChapterDto[] }> {
    let series = await this.repos.series.getById(seriesId);
    if (!series) {
      throw new Error(`Series not found: ${seriesId}`);
    }

    const now = new Date().toISOString();

    // Refresh metadata from MangaDex if linked
    if (series.mangadexId) {
      try {
        const meta = await this.mangadex.getMangaDetails(series.mangadexId);
        series =
          (await this.repos.series.update(series.id, {
            title: meta.title,
            sortTitle: buildSortTitle(meta.title),
            altTitlesJson: JSON.stringify(meta.altTitles),
            description: meta.description,
            status: meta.status,
            year: meta.year,
            authorsJson: JSON.stringify(meta.authors),
            artistsJson: JSON.stringify(meta.artists),
            tagsJson: JSON.stringify(meta.tags),
            demographic: meta.demographic,
            contentRating: meta.contentRating,
            originalLanguage: meta.originalLanguage,
            coverUrl: meta.coverUrl,
            updatedAt: now,
          })) ?? series;
      } catch {
        // Continue refreshing chapters even if metadata endpoint temporarily fails
      }
    }

    const sourcesSettings = await this.settings.getSources();
    const linkedSources = await this.repos.sources.listBySeries(series.id);
    const enabledSources = linkedSources.filter((s) => s.enabled);

    // Order sources by series preferredSource first, then source.priority, then global sourcePriority
    const globalOrder = new Map(sourcesSettings.sourcePriority.map((p, idx) => [p, idx]));
    enabledSources.sort((a, b) => {
      if (series!.preferredSource) {
        if (a.provider === series!.preferredSource && b.provider !== series!.preferredSource) return -1;
        if (b.provider === series!.preferredSource && a.provider !== series!.preferredSource) return 1;
      }
      if (a.priority !== b.priority) return a.priority - b.priority;
      return (globalOrder.get(a.provider) ?? 99) - (globalOrder.get(b.provider) ?? 99);
    });

    // Collect chapters by chapterNumber, preferring higher-priority sources
    const mergedByNumber = new Map<string, SourceChapterEntry>();

    for (const src of enabledSources) {
      const provider = this.sourceRegistry.get(src.provider);
      if (!provider) continue;
      try {
        const fetched = await provider.getChapters(src.externalId, series.preferredLanguage);
        await this.repos.sources.update(src.id, { lastCheckedAt: now });
        for (const ch of fetched) {
          if (ch.language !== series.preferredLanguage) continue;
          if (!mergedByNumber.has(ch.chapterNumber)) {
            mergedByNumber.set(ch.chapterNumber, ch);
          }
        }
      } catch (err) {
        await this.logActivity({
          eventType: 'source.sync_failed',
          level: 'warn',
          message: `Failed syncing "${series.title}" from ${src.provider}: ${
            err instanceof Error ? err.message : String(err)
          }`,
          seriesId: series.id,
        });
      }
    }

    let addedCount = 0;
    for (const entry of mergedByNumber.values()) {
      const existing = await this.repos.chapters.getBySeriesLangNum(
        series.id,
        entry.language,
        entry.chapterNumber,
      );
      if (!existing) {
        const monitored = shouldMonitorChapter(series.monitorMode, !options.initialSync);
        await this.repos.chapters.insert({
          id: crypto.randomUUID(),
          seriesId: series.id,
          chapterNumber: entry.chapterNumber,
          chapterSort: entry.chapterSort,
          volumeNumber: entry.volumeNumber,
          title: entry.title,
          language: entry.language,
          scanlationGroup: entry.scanlationGroup,
          sourceProvider: entry.provider,
          externalChapterId: entry.externalChapterId,
          externalUrl: entry.externalUrl,
          publishedAt: entry.publishedAt,
          monitored,
          status: 'missing',
          filePath: null,
          fileSize: null,
          pageCount: null,
          errorMessage: null,
          downloadedAt: null,
          createdAt: now,
          updatedAt: now,
        });
        addedCount += 1;
      } else if (existing.status !== 'downloaded') {
        // Update best source reference if chapter isn't already downloaded
        await this.repos.chapters.update(existing.id, {
          title: existing.title ?? entry.title,
          volumeNumber: existing.volumeNumber ?? entry.volumeNumber,
          scanlationGroup: entry.scanlationGroup ?? existing.scanlationGroup,
          sourceProvider: entry.provider,
          externalChapterId: entry.externalChapterId,
          externalUrl: entry.externalUrl,
          publishedAt: existing.publishedAt ?? entry.publishedAt,
          updatedAt: now,
        });
      }
    }

    series =
      (await this.repos.series.update(series.id, {
        lastSyncedAt: now,
        updatedAt: now,
      })) ?? series;

    if (addedCount > 0) {
      await this.logActivity({
        eventType: 'series.chapters_discovered',
        message: `Discovered ${addedCount} new chapter(s) for "${series.title}"`,
        seriesId: series.id,
      });
    }

    this.eventBus.emit({ type: 'series:updated', seriesId: series.id });

    const [sources, chapters] = await Promise.all([
      this.repos.sources.listBySeries(series.id),
      this.repos.chapters.listBySeries(series.id),
    ]);
    return { series, sources, chapters };
  }

  async deleteSeries(seriesId: string, deleteFiles = false): Promise<boolean> {
    const series = await this.repos.series.getById(seriesId);
    if (!series) return false;

    if (series.coverPath) {
      await fs.rm(series.coverPath, { force: true }).catch(() => undefined);
    }
    if (deleteFiles) {
      const seriesDir = path.resolve(series.rootFolder, series.folderName);
      if (seriesDir.startsWith(path.resolve(series.rootFolder) + path.sep)) {
        await fs.rm(seriesDir, { recursive: true, force: true }).catch(() => undefined);
      }
    }

    const deleted = await this.repos.series.delete(seriesId);
    if (deleted) {
      await this.logActivity({
        eventType: 'series.deleted',
        message: `Removed series "${series.title}"${deleteFiles ? ' (with files)' : ''}`,
      });
    }
    return deleted;
  }
}
