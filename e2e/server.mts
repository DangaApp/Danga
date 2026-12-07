import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import type { MetadataSearchResultDto, SourceSearchResultDto } from '@danga/shared';
import { createApp } from '../apps/server/src/app.js';
import type { AppConfig } from '../apps/server/src/config.js';
import type { MangaDexMetadataProvider } from '../apps/server/src/providers/metadata/mangadex.js';
import { SourceRegistry } from '../apps/server/src/providers/sources/registry.js';
import type { MangaSourceProvider } from '../apps/server/src/providers/sources/types.js';

const TINY_PNG = Buffer.from(
  '89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000d49484452',
  'hex',
);

const MOCK_CATALOG: MetadataSearchResultDto[] = [
  {
    mangadexId: 'md-csm',
    title: 'Chainsaw Man',
    altTitles: ['Chensoman'],
    description: 'Denji becomes a devil hunter with Pochita.',
    status: 'ongoing',
    year: 2018,
    authors: ['Tatsuki Fujimoto'],
    artists: ['Tatsuki Fujimoto'],
    tags: ['Action', 'Horror'],
    demographic: 'shounen',
    contentRating: 'safe',
    originalLanguage: 'ja',
    coverUrl: 'https://example.invalid/csm.jpg',
  },
  {
    mangadexId: 'md-ddd',
    title: 'Dandadan',
    altTitles: ['Dan Da Dan'],
    description: 'Momo and Okarun investigate ghosts and aliens.',
    status: 'ongoing',
    year: 2021,
    authors: ['Yukinobu Tatsu'],
    artists: ['Yukinobu Tatsu'],
    tags: ['Action', 'Comedy', 'Supernatural'],
    demographic: 'shounen',
    contentRating: 'safe',
    originalLanguage: 'ja',
    coverUrl: 'https://example.invalid/ddd.jpg',
  },
];

function createMockMangadex(): MangaDexMetadataProvider {
  return {
    searchManga: async (q: string) => {
      const needle = q.trim().toLowerCase();
      return MOCK_CATALOG.filter(
        (m) =>
          m.title.toLowerCase().includes(needle) ||
          m.altTitles.some((a) => a.toLowerCase().includes(needle)),
      );
    },
    getMangaDetails: async (id: string) => {
      return MOCK_CATALOG.find((m) => m.mangadexId === id) ?? MOCK_CATALOG[0]!;
    },
    getChapterFeed: async () => [],
    downloadCover: async (_url: string, dest: string) => {
      await fs.mkdir(path.dirname(dest), { recursive: true });
      await fs.writeFile(dest, TINY_PNG);
      return dest;
    },
  } as unknown as MangaDexMetadataProvider;
}

function createMockSourceRegistry(): SourceRegistry {
  const wcCatalog: SourceSearchResultDto[] = [
    {
      provider: 'weebcentral',
      externalId: 'wc-csm',
      externalUrl: 'https://weebcentral.com/series/wc-csm/Chainsaw-Man',
      title: 'Chainsaw Man',
      coverUrl: null,
      author: 'Tatsuki Fujimoto',
      status: 'Ongoing',
    },
    {
      provider: 'weebcentral',
      externalId: 'wc-csm-colored',
      externalUrl: 'https://weebcentral.com/series/wc-csm-colored/Chainsaw-Man-Colored',
      title: 'Chainsaw Man (Digital Colored)',
      coverUrl: null,
      author: 'Tatsuki Fujimoto',
      status: 'Ongoing',
    },
    {
      provider: 'weebcentral',
      externalId: 'wc-ddd',
      externalUrl: 'https://weebcentral.com/series/wc-ddd/Dandadan',
      title: 'Dandadan',
      coverUrl: null,
      author: 'Yukinobu Tatsu',
      status: 'Ongoing',
    },
  ];

  const weebcentral: MangaSourceProvider = {
    id: 'weebcentral',
    displayName: 'WeebCentral',
    supportsSearch: true,
    searchSeries: async (q: string) => {
      const needle = q.trim().toLowerCase();
      return wcCatalog.filter((item) => item.title.toLowerCase().includes(needle));
    },
    getChapters: async (externalSeriesId: string) => {
      const prefix = externalSeriesId.startsWith('wc-ddd') ? 'ddd' : 'csm';
      return [
        {
          provider: 'weebcentral',
          externalChapterId: `wc-${prefix}-1`,
          externalUrl: `https://weebcentral.com/chapters/wc-${prefix}-1`,
          chapterNumber: '1',
          chapterSort: 1,
          volumeNumber: '1',
          title: prefix === 'csm' ? 'Dog & Chainsaw' : 'That Is How Love Starts',
          language: 'en',
          scanlationGroup: 'WeebCentral',
          publishedAt: '2022-01-01T00:00:00Z',
        },
        {
          provider: 'weebcentral',
          externalChapterId: `wc-${prefix}-2`,
          externalUrl: `https://weebcentral.com/chapters/wc-${prefix}-2`,
          chapterNumber: '2',
          chapterSort: 2,
          volumeNumber: '1',
          title: prefix === 'csm' ? 'The Place Where Pochita Is' : 'That Is a Space Alien',
          language: 'en',
          scanlationGroup: 'WeebCentral',
          publishedAt: '2022-01-08T00:00:00Z',
        },
      ];
    },
    getChapterPages: async (externalChapterId: string) => [
      { index: 0, url: `https://cdn.example.invalid/${externalChapterId}/1.png` },
      { index: 1, url: `https://cdn.example.invalid/${externalChapterId}/2.png` },
    ],
    downloadPage: async () => ({
      buffer: TINY_PNG,
      contentType: 'image/png',
    }),
  };

  const mangadexSource: MangaSourceProvider = {
    id: 'mangadex',
    displayName: 'MangaDex',
    supportsSearch: true,
    searchSeries: async (q: string) =>
      MOCK_CATALOG.filter((m) => m.title.toLowerCase().includes(q.trim().toLowerCase())).map(
        (m) => ({
          provider: 'mangadex' as const,
          externalId: m.mangadexId,
          externalUrl: `https://mangadex.org/title/${m.mangadexId}`,
          title: m.title,
          coverUrl: m.coverUrl,
          author: m.authors[0] ?? null,
          status: m.status,
        }),
      ),
    getChapters: async () => [],
    getChapterPages: async () => [],
    downloadPage: async () => ({ buffer: TINY_PNG, contentType: 'image/png' }),
  };

  const registry = new SourceRegistry();
  registry.register(weebcentral);
  registry.register(mangadexSource);
  return registry;
}

async function main(): Promise<void> {
  const port = Number(process.env.E2E_PORT ?? 14173);
  const baseDir = await fs.mkdtemp(path.join(os.tmpdir(), 'danga-e2e-'));
  const configDir = path.join(baseDir, 'config');
  const libraryDir = path.join(baseDir, 'library');

  const config: AppConfig = {
    port,
    host: '127.0.0.1',
    logLevel: 'warn',
    configDir,
    libraryDir,
    coversDir: path.join(configDir, 'covers'),
    databaseUrl: undefined,
    authModeOverride: undefined,
    playwrightHeadless: true,
    staticDir: path.resolve(process.cwd(), 'apps', 'web', 'dist'),
    version: '0.1.0-e2e',
  };

  const ctx = await createApp({
    config,
    mangadex: createMockMangadex(),
    sourceRegistry: createMockSourceRegistry(),
    startScheduler: false,
  });

  ctx.app.post('/__test/reset', async () => {
    if (ctx.db.dialect === 'sqlite') {
      ctx.db.sqlite.exec(`
        DELETE FROM download_jobs;
        DELETE FROM chapters;
        DELETE FROM series_sources;
        DELETE FROM series;
        DELETE FROM activity_logs;
        DELETE FROM settings;
      `);
    }
    await fs.rm(libraryDir, { recursive: true, force: true });
    await fs.rm(config.coversDir, { recursive: true, force: true });
    await fs.mkdir(libraryDir, { recursive: true });
    await fs.mkdir(config.coversDir, { recursive: true });
    ctx.settings.resetCache();
    await ctx.settings.init();
    return { ok: true };
  });

  const cleanup = async () => {
    await ctx.shutdown();
    await fs.rm(baseDir, { recursive: true, force: true });
    process.exit(0);
  };
  process.on('SIGINT', () => void cleanup());
  process.on('SIGTERM', () => void cleanup());

  await ctx.app.listen({ port, host: '127.0.0.1' });
  console.log(`E2E server listening on http://127.0.0.1:${port}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
