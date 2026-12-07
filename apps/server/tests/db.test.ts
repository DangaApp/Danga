import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { eq } from 'drizzle-orm';
import { drizzle as drizzlePg } from 'drizzle-orm/node-postgres';
import { openDatabase } from '../src/db/connection.js';
import { createRepositories } from '../src/db/repositories.js';
import * as pgSchema from '../src/db/schema/pg.js';

describe('database (SQLite + PostgreSQL schema parity)', () => {
  it('applies SQLite migrations and performs full repository CRUD + cascade deletes', async () => {
    const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'danga-db-'));
    const conn = await openDatabase({ configDir: tmpDir });
    try {
      expect(conn.dialect).toBe('sqlite');
      const repos = createRepositories(conn);
      const now = new Date().toISOString();

      const series = await repos.series.insert({
        id: crypto.randomUUID(),
        mangadexId: 'md-123',
        title: 'Dandadan',
        sortTitle: 'dandadan',
        altTitlesJson: '["Dan Da Dan"]',
        description: 'Occult action',
        status: 'ongoing',
        year: 2021,
        authorsJson: '["Yukinobu Tatsu"]',
        artistsJson: '["Yukinobu Tatsu"]',
        tagsJson: '["Action","Comedy"]',
        demographic: 'shounen',
        contentRating: 'safe',
        originalLanguage: 'ja',
        coverUrl: null,
        coverPath: null,
        rootFolder: '/library',
        folderName: 'Dandadan',
        monitored: true,
        monitorMode: 'all',
        preferredLanguage: 'en',
        preferredSource: 'weebcentral',
        lastSyncedAt: null,
        createdAt: now,
        updatedAt: now,
      });

      await repos.sources.upsert({
        id: crypto.randomUUID(),
        seriesId: series.id,
        provider: 'weebcentral',
        externalId: 'wc-1',
        externalUrl: 'https://weebcentral.com/series/wc-1',
        title: 'Dandadan',
        priority: 0,
        enabled: true,
        lastCheckedAt: null,
        createdAt: now,
      });

      const chapter = await repos.chapters.insert({
        id: crypto.randomUUID(),
        seriesId: series.id,
        chapterNumber: '1',
        chapterSort: 1,
        volumeNumber: '1',
        title: 'That Is How Love Starts',
        language: 'en',
        scanlationGroup: 'WeebCentral',
        sourceProvider: 'weebcentral',
        externalChapterId: 'wc-ch-1',
        externalUrl: 'https://weebcentral.com/chapters/wc-ch-1',
        publishedAt: null,
        monitored: true,
        status: 'missing',
        filePath: null,
        fileSize: null,
        pageCount: null,
        errorMessage: null,
        downloadedAt: null,
        createdAt: now,
        updatedAt: now,
      });

      const wanted = await repos.chapters.listWanted();
      expect(wanted).toHaveLength(1);
      expect(wanted[0]?.seriesTitle).toBe('Dandadan');

      const withStats = await repos.series.listAllWithStats();
      expect(withStats[0]?.stats.missingChapters).toBe(1);

      await repos.settings.set('test_key', JSON.stringify({ hello: 'world' }), now);
      expect(await repos.settings.get('test_key')).toBe('{"hello":"world"}');

      await repos.series.delete(series.id);
      expect(await repos.chapters.getById(chapter.id)).toBeNull();
      expect(await repos.sources.listBySeries(series.id)).toHaveLength(0);
    } finally {
      await conn.close();
      await fs.rm(tmpDir, { recursive: true, force: true });
    }
  });

  it('builds valid PostgreSQL Drizzle queries from pgSchema', () => {
    const pgDb = drizzlePg.mock({ schema: pgSchema });
    const q = pgDb
      .select()
      .from(pgSchema.series)
      .where(eq(pgSchema.series.mangadexId, 'abc'))
      .toSQL();
    expect(q.sql).toContain('from "series"');
    expect(q.sql).toContain('"mangadex_id" = $1');
    expect(q.params).toEqual(['abc']);

    const ins = pgDb
      .insert(pgSchema.series)
      .values({
        id: 'id-1',
        mangadexId: null,
        title: 'Test',
        sortTitle: 'test',
        altTitlesJson: '[]',
        description: '',
        status: 'ongoing',
        year: 2024,
        authorsJson: '[]',
        artistsJson: '[]',
        tagsJson: '[]',
        demographic: null,
        contentRating: null,
        originalLanguage: null,
        coverUrl: null,
        coverPath: null,
        rootFolder: '/library',
        folderName: 'Test',
        monitored: true,
        monitorMode: 'all',
        preferredLanguage: 'en',
        preferredSource: null,
        lastSyncedAt: null,
        createdAt: '2026-01-01T00:00:00Z',
        updatedAt: '2026-01-01T00:00:00Z',
      })
      .toSQL();
    expect(ins.params).toContain(true);
    expect(ins.params).not.toContain(1);
  });
});
