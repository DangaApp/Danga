import type { FastifyInstance } from 'fastify';
import type { Repositories } from '../db/repositories.js';
import type { DownloadManager } from '../jobs/downloadManager.js';

export function registerQueueRoutes(
  app: FastifyInstance,
  deps: {
    repos: Repositories;
    downloadManager: DownloadManager;
  },
): void {
  app.get('/api/v1/wanted', async (req) => {
    const limitParam = Number((req.query as { limit?: string }).limit);
    const limit = Number.isFinite(limitParam) && limitParam > 0 ? Math.min(limitParam, 500) : 250;
    return deps.repos.chapters.listWanted(limit);
  });

  app.post('/api/v1/wanted/download-all', async () => {
    const jobs = await deps.downloadManager.enqueueAllWanted();
    return { queuedCount: jobs.length, jobs };
  });

  app.get('/api/v1/queue', async () => {
    return deps.repos.jobs.listAll(150);
  });

  app.post('/api/v1/queue/:jobId/cancel', async (req, reply) => {
    const { jobId } = req.params as { jobId: string };
    const updated = await deps.downloadManager.cancelJob(jobId);
    if (!updated) {
      return reply.code(404).send({ error: 'Download job not found' });
    }
    return updated;
  });

  app.post('/api/v1/queue/:jobId/retry', async (req, reply) => {
    const { jobId } = req.params as { jobId: string };
    const updated = await deps.downloadManager.retryJob(jobId);
    if (!updated) {
      return reply.code(404).send({ error: 'Download job not found' });
    }
    return updated;
  });

  app.delete('/api/v1/queue/completed', async () => {
    const removed = await deps.repos.jobs.deleteFinished();
    return { removed };
  });

  app.get('/api/v1/activity', async (req) => {
    const limitParam = Number((req.query as { limit?: string }).limit);
    const limit = Number.isFinite(limitParam) && limitParam > 0 ? Math.min(limitParam, 500) : 100;
    return deps.repos.activity.listRecent(limit);
  });
}
