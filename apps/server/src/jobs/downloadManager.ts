import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import type { DownloadJobDto, SourceProviderId } from '@danga/shared';
import type { Repositories } from '../db/repositories.js';
import type { AppEventBus } from '../events/eventBus.js';
import type { WebhookService } from '../integrations/webhooks.js';
import { isLikelyValidImage, writeCbzArchive, type PageBufferEntry } from '../packager/cbz.js';
import { buildComicInfoXml } from '../packager/comicInfo.js';
import { resolveSafeChapterPath } from '../packager/naming.js';
import type { SourceRegistry } from '../providers/sources/registry.js';
import type { SettingsService } from '../settings/settingsService.js';

export class DownloadManager {
  private readonly activeControllers = new Map<string, AbortController>();
  private readonly runningJobIds = new Set<string>();
  private pumping = false;
  private pumpRequested = false;

  constructor(
    private readonly repos: Repositories,
    private readonly settings: SettingsService,
    private readonly sourceRegistry: SourceRegistry,
    private readonly webhooks: WebhookService,
    private readonly eventBus: AppEventBus,
  ) {}

  async init(): Promise<void> {
    await this.repos.jobs.recoverStaleRunning();
    await this.repos.chapters.recoverDownloadingChapters();
    this.schedulePump();
  }

  async enqueueChapter(chapterId: string): Promise<DownloadJobDto> {
    const chapter = await this.repos.chapters.getById(chapterId);
    if (!chapter) {
      throw new Error(`Chapter not found: ${chapterId}`);
    }
    const existing = await this.repos.jobs.getActiveForChapter(chapterId);
    if (existing) {
      return existing;
    }

    const series = await this.repos.series.getById(chapter.seriesId);
    if (!series) {
      throw new Error(`Series not found for chapter: ${chapterId}`);
    }

    let provider: SourceProviderId | null = chapter.sourceProvider;
    if (!provider || !chapter.externalChapterId) {
      const sources = await this.repos.sources.listBySeries(series.id);
      const enabled = sources.find((s) => s.enabled);
      provider = enabled?.provider ?? series.preferredSource ?? 'mangadex';
    }

    const now = new Date().toISOString();
    const job = await this.repos.jobs.insert({
      id: crypto.randomUUID(),
      seriesId: series.id,
      chapterId: chapter.id,
      provider,
      status: 'queued',
      progress: 0,
      totalPages: null,
      downloadedPages: 0,
      attempts: 0,
      maxAttempts: 3,
      errorMessage: null,
      startedAt: null,
      finishedAt: null,
      createdAt: now,
      updatedAt: now,
    });

    await this.repos.chapters.update(chapter.id, {
      status: 'queued',
      errorMessage: null,
      updatedAt: now,
    });

    this.eventBus.emit({ type: 'queue:updated', jobId: job.id });
    this.eventBus.emit({
      type: 'chapter:updated',
      seriesId: series.id,
      chapterId: chapter.id,
      status: 'queued',
    });

    this.schedulePump();
    return job;
  }

  async enqueueMissingForSeries(seriesId: string): Promise<DownloadJobDto[]> {
    const missing = await this.repos.chapters.listMissingMonitoredBySeries(seriesId);
    const jobs: DownloadJobDto[] = [];
    for (const ch of missing) {
      jobs.push(await this.enqueueChapter(ch.id));
    }
    return jobs;
  }

  async enqueueAllWanted(): Promise<DownloadJobDto[]> {
    const wanted = await this.repos.chapters.listWanted(500);
    const jobs: DownloadJobDto[] = [];
    for (const ch of wanted) {
      jobs.push(await this.enqueueChapter(ch.id));
    }
    return jobs;
  }

  async cancelJob(jobId: string): Promise<DownloadJobDto | null> {
    const job = await this.repos.jobs.getById(jobId);
    if (!job) return null;

    const controller = this.activeControllers.get(jobId);
    if (controller) {
      controller.abort();
    }

    const now = new Date().toISOString();
    const updated = await this.repos.jobs.update(jobId, {
      status: 'cancelled',
      finishedAt: now,
      updatedAt: now,
    });
    const chapter = await this.repos.chapters.getById(job.chapterId);
    if (chapter && chapter.status !== 'downloaded') {
      await this.repos.chapters.update(chapter.id, {
        status: 'missing',
        updatedAt: now,
      });
      this.eventBus.emit({
        type: 'chapter:updated',
        seriesId: job.seriesId,
        chapterId: job.chapterId,
        status: 'missing',
      });
    }
    this.eventBus.emit({ type: 'queue:updated', jobId });
    return updated;
  }

  async retryJob(jobId: string): Promise<DownloadJobDto | null> {
    const job = await this.repos.jobs.getById(jobId);
    if (!job) return null;
    if (job.status === 'queued' || job.status === 'running') {
      return job;
    }
    const now = new Date().toISOString();
    const updated = await this.repos.jobs.update(jobId, {
      status: 'queued',
      progress: 0,
      downloadedPages: 0,
      errorMessage: null,
      finishedAt: null,
      updatedAt: now,
    });
    await this.repos.chapters.update(job.chapterId, {
      status: 'queued',
      errorMessage: null,
      updatedAt: now,
    });
    this.eventBus.emit({ type: 'queue:updated', jobId });
    this.schedulePump();
    return updated;
  }

  schedulePump(): void {
    this.pumpRequested = true;
    if (this.pumping) return;
    setImmediate(() => {
      void this.pump();
    });
  }

  private async pump(): Promise<void> {
    if (this.pumping) return;
    this.pumping = true;
    try {
      while (this.pumpRequested) {
        this.pumpRequested = false;
        const sourceSettings = await this.settings.getSources();
        const maxConcurrent = Math.max(1, sourceSettings.concurrentChapterDownloads);
        const availableSlots = maxConcurrent - this.runningJobIds.size;
        if (availableSlots <= 0) break;

        const queued = await this.repos.jobs.listQueued(availableSlots);
        for (const job of queued) {
          if (this.runningJobIds.has(job.id)) continue;
          this.runningJobIds.add(job.id);
          void this.executeJob(job.id).finally(() => {
            this.runningJobIds.delete(job.id);
            this.schedulePump();
          });
        }
      }
    } finally {
      this.pumping = false;
    }
  }

  private async executeJob(jobId: string): Promise<void> {
    const job = await this.repos.jobs.getById(jobId);
    if (!job || job.status !== 'queued') return;

    const controller = new AbortController();
    this.activeControllers.set(jobId, controller);
    const startedAt = new Date().toISOString();

    try {
      await this.repos.jobs.update(jobId, {
        status: 'running',
        startedAt,
        attempts: job.attempts + 1,
        errorMessage: null,
        updatedAt: startedAt,
      });
      await this.repos.chapters.update(job.chapterId, {
        status: 'downloading',
        errorMessage: null,
        updatedAt: startedAt,
      });

      this.eventBus.emit({
        type: 'job:progress',
        jobId,
        seriesId: job.seriesId,
        chapterId: job.chapterId,
        status: 'running',
        progress: 0,
        downloadedPages: 0,
        totalPages: null,
      });
      this.eventBus.emit({
        type: 'chapter:updated',
        seriesId: job.seriesId,
        chapterId: job.chapterId,
        status: 'downloading',
      });

      const series = await this.repos.series.getById(job.seriesId);
      const chapter = await this.repos.chapters.getById(job.chapterId);
      if (!series || !chapter) {
        throw new Error('Series or chapter no longer exists');
      }

      const providerId = chapter.sourceProvider ?? job.provider;
      const provider = this.sourceRegistry.get(providerId);
      if (!provider) {
        throw new Error(`Provider "${providerId}" is not registered`);
      }

      let externalChapterId = chapter.externalChapterId;
      if (!externalChapterId) {
        // Attempt resolving chapter on demand from linked source
        const linkedSources = await this.repos.sources.listBySeries(series.id);
        const matchingSource = linkedSources.find((s) => s.provider === providerId && s.enabled);
        if (matchingSource) {
          const remoteChapters = await provider.getChapters(
            matchingSource.externalId,
            chapter.language,
          );
          const found = remoteChapters.find((c) => c.chapterNumber === chapter.chapterNumber);
          if (found) {
            externalChapterId = found.externalChapterId;
            await this.repos.chapters.update(chapter.id, {
              externalChapterId: found.externalChapterId,
              externalUrl: found.externalUrl,
              updatedAt: new Date().toISOString(),
            });
          }
        }
      }

      if (!externalChapterId) {
        throw new Error(`No external chapter ID resolved for Ch. ${chapter.chapterNumber}`);
      }

      if (controller.signal.aborted) {
        throw new Error('Job cancelled');
      }

      const pages = await provider.getChapterPages(externalChapterId);
      if (pages.length === 0) {
        throw new Error('Chapter returned 0 pages');
      }

      const totalPages = pages.length;
      await this.repos.jobs.update(jobId, {
        totalPages,
        updatedAt: new Date().toISOString(),
      });

      const sourcesSettings = await this.settings.getSources();
      const pageConcurrency = Math.max(1, sourcesSettings.concurrentPageDownloads);
      const downloadedPages: PageBufferEntry[] = new Array(totalPages);
      let completedCount = 0;
      let cursor = 0;

      const worker = async (): Promise<void> => {
        while (cursor < pages.length) {
          if (controller.signal.aborted) {
            throw new Error('Job cancelled');
          }
          const idx = cursor;
          cursor += 1;
          const asset = pages[idx]!;
          const { buffer, contentType } = await provider.downloadPage(asset);
          if (!isLikelyValidImage(buffer, contentType)) {
            throw new Error(`Invalid image payload for page ${idx + 1}`);
          }
          downloadedPages[idx] = {
            index: idx,
            buffer,
            contentType,
            url: asset.url,
          };
          completedCount += 1;
          const progress = Math.round((completedCount / totalPages) * 95);
          await this.repos.jobs.update(jobId, {
            downloadedPages: completedCount,
            progress,
            updatedAt: new Date().toISOString(),
          });
          this.eventBus.emit({
            type: 'job:progress',
            jobId,
            seriesId: series.id,
            chapterId: chapter.id,
            status: 'running',
            progress,
            downloadedPages: completedCount,
            totalPages,
          });
        }
      };

      await Promise.all(
        Array.from({ length: Math.min(pageConcurrency, pages.length) }, () => worker()),
      );

      const naming = await this.settings.getNaming();
      const { filePath } = resolveSafeChapterPath({
        rootFolder: series.rootFolder,
        folderName: series.folderName,
        chapterFileTemplate: naming.chapterFileTemplate,
        context: {
          seriesTitle: series.title,
          year: series.year,
          chapterNumber: chapter.chapterNumber,
          volumeNumber: chapter.volumeNumber,
          chapterTitle: chapter.title,
        },
      });

      const comicInfoXml = naming.writeComicInfo
        ? buildComicInfoXml({ series, chapter, pageCount: totalPages })
        : undefined;

      const archive = await writeCbzArchive({
        destinationPath: filePath,
        pages: downloadedPages,
        comicInfoXml,
      });

      // Ensure series cover.jpg exists if enabled
      if (naming.saveSeriesCover && series.coverPath) {
        const seriesCoverPath = filePath.replace(/[^/\\]+$/, 'cover.jpg');
        await fs.access(seriesCoverPath).catch(async () => {
          await fs.copyFile(series.coverPath!, seriesCoverPath).catch(() => undefined);
        });
      }

      const finishedAt = new Date().toISOString();
      const updatedChapter = await this.repos.chapters.update(chapter.id, {
        status: 'downloaded',
        filePath: archive.filePath,
        fileSize: archive.fileSize,
        pageCount: archive.pageCount,
        errorMessage: null,
        downloadedAt: finishedAt,
        updatedAt: finishedAt,
      });

      await this.repos.jobs.update(jobId, {
        status: 'completed',
        progress: 100,
        downloadedPages: totalPages,
        totalPages,
        finishedAt,
        updatedAt: finishedAt,
      });

      const activity = await this.repos.activity.insert({
        id: crypto.randomUUID(),
        eventType: 'chapter.downloaded',
        level: 'info',
        message: `Downloaded ${series.title} Ch. ${chapter.chapterNumber} (${archive.pageCount} pages)`,
        seriesId: series.id,
        chapterId: chapter.id,
        metadataJson: JSON.stringify({ filePath: archive.filePath, fileSize: archive.fileSize }),
        createdAt: finishedAt,
      });

      this.eventBus.emit({
        type: 'job:progress',
        jobId,
        seriesId: series.id,
        chapterId: chapter.id,
        status: 'completed',
        progress: 100,
        downloadedPages: totalPages,
        totalPages,
      });
      this.eventBus.emit({
        type: 'chapter:updated',
        seriesId: series.id,
        chapterId: chapter.id,
        status: 'downloaded',
      });
      this.eventBus.emit({ type: 'series:updated', seriesId: series.id });
      this.eventBus.emit({ type: 'queue:updated', jobId });
      this.eventBus.emit({ type: 'activity:created', activity });

      if (updatedChapter) {
        const webhooks = await this.settings.getWebhooks();
        await this.webhooks.triggerDownloadWebhooks(webhooks, series, updatedChapter);
      }
    } catch (err) {
      const currentJob = await this.repos.jobs.getById(jobId);
      if (currentJob?.status === 'cancelled' || controller.signal.aborted) {
        return;
      }

      const message = err instanceof Error ? err.message : String(err);
      const finishedAt = new Date().toISOString();
      await this.repos.jobs.update(jobId, {
        status: 'failed',
        errorMessage: message,
        finishedAt,
        updatedAt: finishedAt,
      });
      await this.repos.chapters.update(job.chapterId, {
        status: 'failed',
        errorMessage: message,
        updatedAt: finishedAt,
      });

      const activity = await this.repos.activity.insert({
        id: crypto.randomUUID(),
        eventType: 'chapter.failed',
        level: 'error',
        message: `Download failed for chapter ${job.chapterId}: ${message}`,
        seriesId: job.seriesId,
        chapterId: job.chapterId,
        metadataJson: null,
        createdAt: finishedAt,
      });

      this.eventBus.emit({
        type: 'job:progress',
        jobId,
        seriesId: job.seriesId,
        chapterId: job.chapterId,
        status: 'failed',
        progress: currentJob?.progress ?? 0,
        downloadedPages: currentJob?.downloadedPages ?? 0,
        totalPages: currentJob?.totalPages ?? null,
        errorMessage: message,
      });
      this.eventBus.emit({
        type: 'chapter:updated',
        seriesId: job.seriesId,
        chapterId: job.chapterId,
        status: 'failed',
      });
      this.eventBus.emit({ type: 'queue:updated', jobId });
      this.eventBus.emit({ type: 'activity:created', activity });
    } finally {
      this.activeControllers.delete(jobId);
    }
  }
}
