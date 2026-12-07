import type { FastifyInstance } from 'fastify';
import { authCredentialsSchema } from '@danga/shared';
import { extractApiKey } from '../auth/authPlugin.js';
import { SESSION_COOKIE_NAME, type AuthService } from '../auth/authService.js';
import type { AppConfig } from '../config.js';
import type { Repositories } from '../db/repositories.js';
import type { AppEventBus } from '../events/eventBus.js';
import type { PlaywrightBrowserPool } from '../providers/sources/browserPool.js';

export function registerSystemRoutes(
  app: FastifyInstance,
  deps: {
    config: AppConfig;
    repos: Repositories;
    authService: AuthService;
    eventBus: AppEventBus;
    browserPool: PlaywrightBrowserPool;
    startedAtMs: number;
  },
): void {
  app.get('/api/v1/health', async () => ({
    status: 'ok',
    version: deps.config.version,
    dialect: deps.repos.dialect,
  }));

  app.get('/api/v1/system/status', async () => {
    const [seriesCount, chapterCounts, queueLength] = await Promise.all([
      deps.repos.series.count(),
      deps.repos.chapters.getCounts(),
      deps.repos.jobs.countPending(),
    ]);
    return {
      version: deps.config.version,
      dialect: deps.repos.dialect,
      uptimeSeconds: Math.floor((Date.now() - deps.startedAtMs) / 1000),
      configDir: deps.config.configDir,
      libraryDir: deps.config.libraryDir,
      playwrightAvailable: deps.browserPool.isAvailable(),
      playwrightBrowserActive: deps.browserPool.isActive(),
      seriesCount,
      chapterCount: chapterCounts.total,
      downloadedCount: chapterCounts.downloaded,
      queueLength,
    };
  });

  app.get('/api/v1/events', async (req, reply) => {
    reply.raw.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
    });

    const writeEvent = (data: unknown) => {
      reply.raw.write(`data: ${JSON.stringify(data)}\n\n`);
    };

    writeEvent({ type: 'connected', timestamp: new Date().toISOString() });

    const unsubscribe = deps.eventBus.subscribe((evt) => {
      writeEvent(evt);
    });

    const keepalive = setInterval(() => {
      reply.raw.write(': keepalive\n\n');
    }, 25_000);

    req.raw.on('close', () => {
      clearInterval(keepalive);
      unsubscribe();
    });

    return reply;
  });

  app.get('/api/v1/auth/status', async (req) => {
    const sessionCookie = req.cookies[SESSION_COOKIE_NAME];
    const apiKey = extractApiKey(req);
    return deps.authService.getStatus(sessionCookie, apiKey);
  });

  app.post('/api/v1/auth/setup', async (req, reply) => {
    const parsed = authCredentialsSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: parsed.error.flatten() });
    }
    try {
      const token = await deps.authService.setupCredentials(
        parsed.data.username,
        parsed.data.password,
      );
      reply.setCookie(SESSION_COOKIE_NAME, token, {
        path: '/',
        httpOnly: true,
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60,
      });
      return { ok: true };
    } catch (err) {
      return reply.code(409).send({
        error: err instanceof Error ? err.message : 'Auth setup failed',
      });
    }
  });

  app.post('/api/v1/auth/login', async (req, reply) => {
    const parsed = authCredentialsSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: parsed.error.flatten() });
    }
    const token = await deps.authService.login(parsed.data.username, parsed.data.password);
    if (!token) {
      return reply.code(401).send({ error: 'Invalid username or password' });
    }
    reply.setCookie(SESSION_COOKIE_NAME, token, {
      path: '/',
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60,
    });
    return { ok: true };
  });

  app.post('/api/v1/auth/logout', async (_req, reply) => {
    reply.clearCookie(SESSION_COOKIE_NAME, { path: '/' });
    return { ok: true };
  });
}
