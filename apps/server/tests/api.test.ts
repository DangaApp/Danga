import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import type { MetadataSearchResultDto } from '@danga/shared';
import { createApp, type AppContext } from '../src/app.js';
import type { AppConfig } from '../src/config.js';
import type { MangaDexMetadataProvider } from '../src/providers/metadata/mangadex.js';
import { SourceRegistry } from '../src/providers/sources/registry.js';
import type { MangaSourceProvider } from '../src/providers/sources/types.js';

const TINY_PNG = Buffer.from(
  '89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000d49484452',
  'hex',
);

function createMockDependencies() {
  const sampleMeta: MetadataSearchResultDto = {
    mangadexId: 'md-csm',
    title: 'Chainsaw Man',
    altTitles: ['Chensoman'],
    description: 'Denji fights devils.',
    status: 'ongoing',
    year: 2018,
    authors: ['Tatsuki Fujimoto'],
    artists: ['Tatsuki Fujimoto'],
    tags: ['Action'],
    demographic: 'shounen',
    contentRating: 'safe',
    originalLanguage: 'ja',
    coverUrl: 'https://example.invalid/cover.jpg',
  };

  const mockMangadex = {
    searchManga: async () => [sampleMeta],
    getMangaDetails: async () => sampleMeta,
    getChapterFeed: async () => [],
    downloadCover: async (_url: string, dest: string) => {
      await fs.mkdir(path.dirname(dest), { recursive: true });
      await fs.writeFile(dest, TINY_PNG);
      return dest;
    },
  } as unknown as MangaDexMetadataProvider;

  const mockWeebCentral: MangaSourceProvider = {
    id: 'weebcentral',
    displayName: 'WeebCentral',
    supportsSearch: true,
    searchSeries: async () => [
      {
        provider: 'weebcentral',
        externalId: 'wc-csm',
        externalUrl: 'https://weebcentral.com/series/wc-csm/Chainsaw-Man',
        title: 'Chainsaw Man',
        coverUrl: null,
        author: null,
        status: null,
      },
    ],
    getChapters: async () => [
      {
        provider: 'weebcentral',
        externalChapterId: 'wc-ch-1',
        externalUrl: 'https://weebcentral.com/chapters/wc-ch-1',
        chapterNumber: '1',
        chapterSort: 1,
        volumeNumber: '1',
        title: 'Dog & Chainsaw',
        language: 'en',
        scanlationGroup: 'WeebCentral',
        publishedAt: '2018-12-03T00:00:00Z',
      },
    ],
    getChapterPages: async () => [
      { index: 0, url: 'https://cdn.example.invalid/1.png' },
      { index: 1, url: 'https://cdn.example.invalid/2.png' },
    ],
    downloadPage: async () => ({
      buffer: TINY_PNG,
      contentType: 'image/png',
    }),
  };

  const registry = new SourceRegistry();
  registry.register(mockWeebCentral);

  return { mockMangadex, registry };
}

describe('Fastify REST API integration', () => {
  const contexts: AppContext[] = [];
  const tempDirs: string[] = [];

  afterEach(async () => {
    while (contexts.length > 0) {
      await contexts.pop()!.shutdown();
    }
    while (tempDirs.length > 0) {
      await fs.rm(tempDirs.pop()!, { recursive: true, force: true });
    }
  });

  async function bootTestApp(authMode?: 'none' | 'forms'): Promise<AppContext> {
    const baseDir = await fs.mkdtemp(path.join(os.tmpdir(), 'danga-api-'));
    tempDirs.push(baseDir);
    const config: AppConfig = {
      port: 0,
      host: '127.0.0.1',
      logLevel: 'silent',
      configDir: path.join(baseDir, 'config'),
      libraryDir: path.join(baseDir, 'library'),
      coversDir: path.join(baseDir, 'config', 'covers'),
      databaseUrl: undefined,
      authModeOverride: authMode,
      playwrightHeadless: true,
      staticDir: undefined,
      version: '0.1.0',
    };
    const { mockMangadex, registry } = createMockDependencies();
    const ctx = await createApp({
      config,
      mangadex: mockMangadex,
      sourceRegistry: registry,
      startScheduler: false,
    });
    contexts.push(ctx);
    return ctx;
  }

  it('adds a series, auto-links WeebCentral, syncs chapters, downloads CBZ, and deletes file', async () => {
    const ctx = await bootTestApp();

    const health = await ctx.app.inject({ method: 'GET', url: '/api/v1/health' });
    expect(health.statusCode).toBe(200);
    expect(health.json()).toMatchObject({ status: 'ok', dialect: 'sqlite' });

    const search = await ctx.app.inject({
      method: 'GET',
      url: '/api/v1/metadata/search?q=Chainsaw',
    });
    expect(search.statusCode).toBe(200);
    expect(search.json()[0].mangadexId).toBe('md-csm');

    const added = await ctx.app.inject({
      method: 'POST',
      url: '/api/v1/series',
      payload: {
        mangadexId: 'md-csm',
        monitored: true,
        monitorMode: 'all',
        preferredLanguage: 'en',
      },
    });
    expect(added.statusCode).toBe(201);
    const addedBody = added.json();
    expect(addedBody.series.title).toBe('Chainsaw Man');
    expect(addedBody.chapters).toHaveLength(1);
    const chapterId = addedBody.chapters[0].id as string;

    // Wanted endpoint lists missing chapter
    const wantedRes = await ctx.app.inject({ method: 'GET', url: '/api/v1/wanted' });
    expect(wantedRes.statusCode).toBe(200);
    expect(wantedRes.json()).toHaveLength(1);

    // Enqueue download and wait briefly for background worker
    const dlRes = await ctx.app.inject({
      method: 'POST',
      url: `/api/v1/chapters/${chapterId}/download`,
    });
    expect(dlRes.statusCode).toBe(202);

    let downloadedPath: string | null = null;
    for (let i = 0; i < 40; i += 1) {
      const detail = await ctx.app.inject({
        method: 'GET',
        url: `/api/v1/series/${addedBody.series.id}`,
      });
      const ch = detail.json().chapters[0];
      if (ch.status === 'downloaded') {
        downloadedPath = ch.filePath;
        expect(ch.pageCount).toBe(2);
        break;
      }
      await new Promise((r) => setTimeout(r, 25));
    }

    expect(downloadedPath).toBeTruthy();
    expect(downloadedPath!.endsWith('.cbz')).toBe(true);
    const cbzStat = await fs.stat(downloadedPath!);
    expect(cbzStat.size).toBeGreaterThan(100);

    // Delete downloaded file resets chapter status to missing
    const delFile = await ctx.app.inject({
      method: 'DELETE',
      url: `/api/v1/chapters/${chapterId}/file`,
    });
    expect(delFile.statusCode).toBe(200);
    expect(delFile.json().status).toBe('missing');
  });

  it('enforces optional forms authentication and API key header', async () => {
    const ctx = await bootTestApp('forms');

    const blocked = await ctx.app.inject({ method: 'GET', url: '/api/v1/series' });
    expect(blocked.statusCode).toBe(401);

    const setup = await ctx.app.inject({
      method: 'POST',
      url: '/api/v1/auth/setup',
      payload: { username: 'admin', password: 'password123' },
    });
    expect(setup.statusCode).toBe(200);
    const sessionCookie = setup.cookies.find((c) => c.name === 'danga_session');
    expect(sessionCookie).toBeTruthy();

    const withCookie = await ctx.app.inject({
      method: 'GET',
      url: '/api/v1/series',
      cookies: { danga_session: sessionCookie!.value },
    });
    expect(withCookie.statusCode).toBe(200);

    const settingsRes = await ctx.app.inject({
      method: 'GET',
      url: '/api/v1/settings',
      cookies: { danga_session: sessionCookie!.value },
    });
    const apiKey = settingsRes.json().auth.apiKey as string;

    const withApiKey = await ctx.app.inject({
      method: 'GET',
      url: '/api/v1/series',
      headers: { 'x-api-key': apiKey },
    });
    expect(withApiKey.statusCode).toBe(200);
  });
});
