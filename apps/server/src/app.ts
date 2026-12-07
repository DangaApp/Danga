import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Fastify, { type FastifyInstance } from 'fastify';
import cookie from '@fastify/cookie';
import cors from '@fastify/cors';
import fastifyStatic from '@fastify/static';
import { registerAuthHook } from './auth/authPlugin.js';
import { AuthService } from './auth/authService.js';
import type { AppConfig } from './config.js';
import { openDatabase, type DbConnection } from './db/connection.js';
import { createRepositories, type Repositories } from './db/repositories.js';
import { AppEventBus } from './events/eventBus.js';
import { WebhookService } from './integrations/webhooks.js';
import { DownloadManager } from './jobs/downloadManager.js';
import { SyncScheduler } from './jobs/scheduler.js';
import { MangaDexMetadataProvider } from './providers/metadata/mangadex.js';
import { PlaywrightBrowserPool } from './providers/sources/browserPool.js';
import { MangaDexSourceProvider } from './providers/sources/mangadexSource.js';
import { SourceRegistry } from './providers/sources/registry.js';
import { WeebCentralProvider } from './providers/sources/weebcentral.js';
import { registerQueueRoutes } from './routes/queue.js';
import { registerSearchRoutes } from './routes/search.js';
import { registerSeriesRoutes } from './routes/series.js';
import { registerSettingsRoutes } from './routes/settings.js';
import { registerSystemRoutes } from './routes/system.js';
import { SeriesService } from './services/seriesService.js';
import { SettingsService } from './settings/settingsService.js';

export interface AppContext {
  app: FastifyInstance;
  db: DbConnection;
  repos: Repositories;
  settings: SettingsService;
  authService: AuthService;
  seriesService: SeriesService;
  downloadManager: DownloadManager;
  scheduler: SyncScheduler;
  browserPool: PlaywrightBrowserPool;
  eventBus: AppEventBus;
  sourceRegistry: SourceRegistry;
  shutdown: () => Promise<void>;
}

export interface CreateAppOptions {
  config: AppConfig;
  mangadex?: MangaDexMetadataProvider;
  sourceRegistry?: SourceRegistry;
  webhooks?: WebhookService;
  startScheduler?: boolean;
  startDownloadManager?: boolean;
}

function resolveStaticDir(configured?: string): string | null {
  if (configured && fs.existsSync(configured)) {
    return configured;
  }
  const here = path.dirname(fileURLToPath(import.meta.url));
  const candidates = [
    path.resolve(here, '..', '..', 'web', 'dist'),
    path.resolve(process.cwd(), 'apps', 'web', 'dist'),
    path.resolve(process.cwd(), 'web', 'dist'),
  ];
  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, 'index.html'))) {
      return dir;
    }
  }
  return null;
}

export async function createApp(options: CreateAppOptions): Promise<AppContext> {
  const { config } = options;
  await fs.promises.mkdir(config.configDir, { recursive: true });
  await fs.promises.mkdir(config.libraryDir, { recursive: true });
  await fs.promises.mkdir(config.coversDir, { recursive: true });

  const db = await openDatabase({
    configDir: config.configDir,
    databaseUrl: config.databaseUrl,
  });
  const repos = createRepositories(db);

  const settings = new SettingsService(repos, config);
  await settings.init();

  const authService = new AuthService(settings);
  const eventBus = new AppEventBus();
  const browserPool = new PlaywrightBrowserPool(config.playwrightHeadless);
  const mangadex = options.mangadex ?? new MangaDexMetadataProvider();
  const webhooks = options.webhooks ?? new WebhookService();

  const sourceRegistry = options.sourceRegistry ?? new SourceRegistry();
  if (!options.sourceRegistry) {
    sourceRegistry.register(
      new WeebCentralProvider(browserPool, () => settings.getCachedUsePlaywrightFallback()),
    );
    sourceRegistry.register(new MangaDexSourceProvider(mangadex));
  }

  const seriesService = new SeriesService(
    repos,
    config,
    settings,
    mangadex,
    sourceRegistry,
    eventBus,
  );
  const downloadManager = new DownloadManager(
    repos,
    settings,
    sourceRegistry,
    webhooks,
    eventBus,
  );
  const scheduler = new SyncScheduler(repos, settings, seriesService, downloadManager);

  const app = Fastify({
    logger: {
      level: config.logLevel,
    },
  });

  await app.register(cookie);
  await app.register(cors, {
    origin: true,
    credentials: true,
  });

  registerAuthHook(app, authService);

  const startedAtMs = Date.now();
  registerSystemRoutes(app, {
    config,
    repos,
    authService,
    eventBus,
    browserPool,
    startedAtMs,
  });
  registerSearchRoutes(app, {
    repos,
    mangadex,
    sourceRegistry,
  });
  registerSeriesRoutes(app, {
    repos,
    seriesService,
    downloadManager,
    eventBus,
  });
  registerQueueRoutes(app, {
    repos,
    downloadManager,
  });
  registerSettingsRoutes(app, {
    settings,
    webhooks,
    scheduler,
  });

  // Also add a manual "refresh all" endpoint for Library UI
  app.post('/api/v1/series/refresh-all', async () => {
    return scheduler.runOnce();
  });

  const staticDir = resolveStaticDir(config.staticDir);
  if (staticDir) {
    await app.register(fastifyStatic, {
      root: staticDir,
      prefix: '/',
      wildcard: false,
    });

    app.setNotFoundHandler((req, reply) => {
      if (req.url.startsWith('/api/')) {
        return reply.code(404).send({ error: 'Not Found' });
      }
      return reply.sendFile('index.html');
    });
  }

  if (options.startDownloadManager !== false) {
    await downloadManager.init();
  }
  if (options.startScheduler !== false) {
    await scheduler.start();
  }

  const shutdown = async (): Promise<void> => {
    scheduler.stop();
    await browserPool.close();
    await app.close();
    await db.close();
  };

  return {
    app,
    db,
    repos,
    settings,
    authService,
    seriesService,
    downloadManager,
    scheduler,
    browserPool,
    eventBus,
    sourceRegistry,
    shutdown,
  };
}
