import type { Repositories } from '../db/repositories.js';
import type { SeriesService } from '../services/seriesService.js';
import type { SettingsService } from '../settings/settingsService.js';
import type { DownloadManager } from './downloadManager.js';

export class SyncScheduler {
  private timer: NodeJS.Timeout | null = null;
  private running = false;

  constructor(
    private readonly repos: Repositories,
    private readonly settings: SettingsService,
    private readonly seriesService: SeriesService,
    private readonly downloadManager: DownloadManager,
  ) {}

  async start(): Promise<void> {
    await this.reschedule();
  }

  async reschedule(): Promise<void> {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    const sources = await this.settings.getSources();
    const intervalMs = Math.max(5, sources.syncIntervalMinutes) * 60 * 1000;
    this.timer = setInterval(() => {
      void this.runOnce();
    }, intervalMs);
    this.timer.unref();
  }

  stop(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  async runOnce(): Promise<{ refreshedSeries: number; queuedChapters: number }> {
    if (this.running) {
      return { refreshedSeries: 0, queuedChapters: 0 };
    }
    this.running = true;
    let refreshedSeries = 0;
    let queuedChapters = 0;
    try {
      const allSeries = await this.repos.series.listAll();
      for (const s of allSeries) {
        if (!s.monitored) continue;
        try {
          await this.seriesService.refreshSeries(s.id);
          refreshedSeries += 1;
          const queued = await this.downloadManager.enqueueMissingForSeries(s.id);
          queuedChapters += queued.length;
        } catch {
          // Errors already logged inside refreshSeries
        }
      }
      return { refreshedSeries, queuedChapters };
    } finally {
      this.running = false;
    }
  }
}
