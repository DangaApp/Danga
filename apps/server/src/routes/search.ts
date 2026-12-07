import type { FastifyInstance } from 'fastify';
import { sourceProviderSchema } from '@danga/shared';
import type { Repositories } from '../db/repositories.js';
import type { MangaDexMetadataProvider } from '../providers/metadata/mangadex.js';
import type { SourceRegistry } from '../providers/sources/registry.js';

export function registerSearchRoutes(
  app: FastifyInstance,
  deps: {
    repos: Repositories;
    mangadex: MangaDexMetadataProvider;
    sourceRegistry: SourceRegistry;
  },
): void {
  app.get('/api/v1/metadata/search', async (req, reply) => {
    const query = req.query as { q?: string; limit?: string };
    const q = (query.q ?? '').trim();
    if (!q) {
      return [];
    }
    const limit = query.limit ? Math.min(Math.max(1, Number(query.limit) || 20), 50) : 20;
    try {
      const results = await deps.mangadex.searchManga(q, limit);
      const existingAll = await deps.repos.series.listAll();
      const byMdId = new Map(
        existingAll.filter((s) => s.mangadexId).map((s) => [s.mangadexId!, s.id]),
      );
      return results.map((item) => ({
        ...item,
        alreadyInLibrary: byMdId.has(item.mangadexId),
        librarySeriesId: byMdId.get(item.mangadexId) ?? null,
      }));
    } catch (err) {
      return reply.code(502).send({
        error: err instanceof Error ? err.message : 'MangaDex search failed',
      });
    }
  });

  app.get('/api/v1/metadata/mangadex/:id', async (req, reply) => {
    const { id } = req.params as { id: string };
    try {
      const item = await deps.mangadex.getMangaDetails(id);
      const existing = await deps.repos.series.getByMangadexId(id);
      return {
        ...item,
        alreadyInLibrary: Boolean(existing),
        librarySeriesId: existing?.id ?? null,
      };
    } catch (err) {
      return reply.code(502).send({
        error: err instanceof Error ? err.message : 'MangaDex lookup failed',
      });
    }
  });

  app.get('/api/v1/sources', async () => {
    return deps.sourceRegistry.list();
  });

  app.get('/api/v1/sources/:provider/search', async (req, reply) => {
    const { provider: providerParam } = req.params as { provider: string };
    const parsed = sourceProviderSchema.safeParse(providerParam);
    if (!parsed.success) {
      return reply.code(400).send({ error: `Unknown provider: ${providerParam}` });
    }
    const provider = deps.sourceRegistry.get(parsed.data);
    if (!provider) {
      return reply.code(404).send({ error: `Provider not registered: ${parsed.data}` });
    }
    const q = ((req.query as { q?: string }).q ?? '').trim();
    if (!q) return [];
    try {
      return await provider.searchSeries(q);
    } catch (err) {
      return reply.code(502).send({
        error: err instanceof Error ? err.message : 'Source search failed',
      });
    }
  });
}
