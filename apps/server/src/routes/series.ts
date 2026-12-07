import crypto from 'node:crypto';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import type { FastifyInstance } from 'fastify';
import {
  addSeriesSchema,
  linkSourceSchema,
  updateChapterSchema,
  updateSeriesSchema,
} from '@danga/shared';
import type { Repositories } from '../db/repositories.js';
import type { AppEventBus } from '../events/eventBus.js';
import type { DownloadManager } from '../jobs/downloadManager.js';
import type { SeriesService } from '../services/seriesService.js';

export function registerSeriesRoutes(
  app: FastifyInstance,
  deps: {
    repos: Repositories;
    seriesService: SeriesService;
    downloadManager: DownloadManager;
    eventBus: AppEventBus;
  },
): void {
  app.get('/api/v1/series', async () => {
    return deps.repos.series.listAllWithStats();
  });

  app.post('/api/v1/series', async (req, reply) => {
    const parsed = addSeriesSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: parsed.error.flatten() });
    }
    try {
      const result = await deps.seriesService.addFromMangaDex(parsed.data);
      if (parsed.data.downloadMissingOnAdd) {
        await deps.downloadManager.enqueueMissingForSeries(result.series.id);
      }
      const stats = await deps.repos.chapters.getStatsForSeries(result.series.id);
      return reply.code(201).send({
        ...result,
        series: { ...result.series, stats },
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed adding series';
      const status = msg.includes('already in library') ? 409 : 500;
      return reply.code(status).send({ error: msg });
    }
  });

  app.get('/api/v1/series/:id', async (req, reply) => {
    const { id } = req.params as { id: string };
    const series = await deps.repos.series.getById(id);
    if (!series) {
      return reply.code(404).send({ error: 'Series not found' });
    }
    const [sources, chapters, stats] = await Promise.all([
      deps.repos.sources.listBySeries(id),
      deps.repos.chapters.listBySeries(id),
      deps.repos.chapters.getStatsForSeries(id),
    ]);
    return {
      series: { ...series, stats },
      sources,
      chapters,
    };
  });

  app.patch('/api/v1/series/:id', async (req, reply) => {
    const { id } = req.params as { id: string };
    const parsed = updateSeriesSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: parsed.error.flatten() });
    }
    const updated = await deps.repos.series.update(id, {
      ...parsed.data,
      updatedAt: new Date().toISOString(),
    });
    if (!updated) {
      return reply.code(404).send({ error: 'Series not found' });
    }
    deps.eventBus.emit({ type: 'series:updated', seriesId: id });
    const stats = await deps.repos.chapters.getStatsForSeries(id);
    return { ...updated, stats };
  });

  app.delete('/api/v1/series/:id', async (req, reply) => {
    const { id } = req.params as { id: string };
    const deleteFiles = (req.query as { deleteFiles?: string }).deleteFiles === 'true';
    const deleted = await deps.seriesService.deleteSeries(id, deleteFiles);
    if (!deleted) {
      return reply.code(404).send({ error: 'Series not found' });
    }
    return { ok: true };
  });

  app.post('/api/v1/series/:id/refresh', async (req, reply) => {
    const { id } = req.params as { id: string };
    try {
      const result = await deps.seriesService.refreshSeries(id);
      const stats = await deps.repos.chapters.getStatsForSeries(id);
      return {
        ...result,
        series: { ...result.series, stats },
      };
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Refresh failed';
      return reply.code(msg.includes('not found') ? 404 : 500).send({ error: msg });
    }
  });

  app.post('/api/v1/series/:id/download-missing', async (req, reply) => {
    const { id } = req.params as { id: string };
    const series = await deps.repos.series.getById(id);
    if (!series) {
      return reply.code(404).send({ error: 'Series not found' });
    }
    const jobs = await deps.downloadManager.enqueueMissingForSeries(id);
    return { queuedCount: jobs.length, jobs };
  });

  app.get('/api/v1/series/:id/cover', async (req, reply) => {
    const { id } = req.params as { id: string };
    const series = await deps.repos.series.getById(id);
    if (!series) {
      return reply.code(404).send({ error: 'Series not found' });
    }
    if (series.coverPath && fs.existsSync(series.coverPath)) {
      reply.header('Content-Type', 'image/jpeg');
      reply.header('Cache-Control', 'public, max-age=86400');
      return reply.send(fs.createReadStream(series.coverPath));
    }
    if (series.coverUrl) {
      return reply.redirect(series.coverUrl);
    }
    return reply.code(404).send({ error: 'No cover available' });
  });

  app.post('/api/v1/series/:id/sources', async (req, reply) => {
    const { id } = req.params as { id: string };
    const series = await deps.repos.series.getById(id);
    if (!series) {
      return reply.code(404).send({ error: 'Series not found' });
    }
    const parsed = linkSourceSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: parsed.error.flatten() });
    }
    const existingSources = await deps.repos.sources.listBySeries(id);
    const source = await deps.repos.sources.upsert({
      id: crypto.randomUUID(),
      seriesId: id,
      provider: parsed.data.provider,
      externalId: parsed.data.externalId,
      externalUrl: parsed.data.externalUrl,
      title: parsed.data.title,
      priority: parsed.data.priority ?? existingSources.length,
      enabled: parsed.data.enabled,
      lastCheckedAt: null,
      createdAt: new Date().toISOString(),
    });
    return reply.code(201).send(source);
  });

  app.delete('/api/v1/series/:id/sources/:sourceId', async (req, reply) => {
    const { id, sourceId } = req.params as { id: string; sourceId: string };
    const existing = await deps.repos.sources.getById(sourceId);
    if (!existing || existing.seriesId !== id) {
      return reply.code(404).send({ error: 'Source link not found' });
    }
    await deps.repos.sources.delete(sourceId);
    return { ok: true };
  });

  app.get('/api/v1/series/:id/chapters', async (req, reply) => {
    const { id } = req.params as { id: string };
    const series = await deps.repos.series.getById(id);
    if (!series) {
      return reply.code(404).send({ error: 'Series not found' });
    }
    return deps.repos.chapters.listBySeries(id);
  });

  app.patch('/api/v1/chapters/:id', async (req, reply) => {
    const { id } = req.params as { id: string };
    const parsed = updateChapterSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: parsed.error.flatten() });
    }
    const existing = await deps.repos.chapters.getById(id);
    if (!existing) {
      return reply.code(404).send({ error: 'Chapter not found' });
    }
    const updated = await deps.repos.chapters.update(id, {
      ...parsed.data,
      updatedAt: new Date().toISOString(),
    });
    if (updated) {
      deps.eventBus.emit({
        type: 'chapter:updated',
        seriesId: updated.seriesId,
        chapterId: updated.id,
        status: updated.status,
      });
    }
    return updated;
  });

  app.post('/api/v1/chapters/:id/download', async (req, reply) => {
    const { id } = req.params as { id: string };
    try {
      const job = await deps.downloadManager.enqueueChapter(id);
      return reply.code(202).send(job);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Enqueue failed';
      return reply.code(msg.includes('not found') ? 404 : 400).send({ error: msg });
    }
  });

  app.delete('/api/v1/chapters/:id/file', async (req, reply) => {
    const { id } = req.params as { id: string };
    const chapter = await deps.repos.chapters.getById(id);
    if (!chapter) {
      return reply.code(404).send({ error: 'Chapter not found' });
    }
    if (chapter.filePath) {
      await fsp.rm(chapter.filePath, { force: true }).catch(() => undefined);
    }
    const updated = await deps.repos.chapters.update(id, {
      status: 'missing',
      filePath: null,
      fileSize: null,
      pageCount: null,
      downloadedAt: null,
      updatedAt: new Date().toISOString(),
    });
    if (updated) {
      deps.eventBus.emit({
        type: 'chapter:updated',
        seriesId: updated.seriesId,
        chapterId: updated.id,
        status: 'missing',
      });
      deps.eventBus.emit({ type: 'series:updated', seriesId: updated.seriesId });
    }
    return updated;
  });
}
