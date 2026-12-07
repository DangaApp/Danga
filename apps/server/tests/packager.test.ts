import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { XMLParser } from 'fast-xml-parser';
import type { ChapterDto, SeriesDto } from '@danga/shared';
import { detectImageExtension, isLikelyValidImage, writeCbzArchive } from '../src/packager/cbz.js';
import { buildComicInfoXml } from '../src/packager/comicInfo.js';

// Minimal valid 1x1 PNG bytes (68 bytes)
const TINY_PNG = Buffer.from(
  '89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000d49484452',
  'hex',
);
const TINY_JPG = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(40, 1)]);

describe('packager', () => {
  it('detects image formats via magic bytes and rejects HTML payloads', () => {
    expect(detectImageExtension(TINY_PNG)).toBe('png');
    expect(detectImageExtension(TINY_JPG)).toBe('jpg');
    expect(isLikelyValidImage(TINY_PNG, 'image/png')).toBe(true);
    expect(
      isLikelyValidImage(Buffer.from('<!DOCTYPE html><html><body>Cloudflare</body></html>'), 'text/html'),
    ).toBe(false);
  });

  it('builds valid ComicInfo.xml for Komga/Kavita', () => {
    const series: SeriesDto = {
      id: 's1',
      mangadexId: 'md1',
      title: 'Chainsaw Man',
      sortTitle: 'chainsaw man',
      altTitles: [],
      description: 'Devil hunter story.',
      status: 'ongoing',
      year: 2018,
      authors: ['Tatsuki Fujimoto'],
      artists: ['Tatsuki Fujimoto'],
      tags: ['Action', 'Horror'],
      demographic: 'shounen',
      contentRating: 'safe',
      originalLanguage: 'ja',
      coverUrl: null,
      coverPath: null,
      rootFolder: '/library',
      folderName: 'Chainsaw Man',
      monitored: true,
      monitorMode: 'all',
      preferredLanguage: 'en',
      preferredSource: 'weebcentral',
      lastSyncedAt: null,
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
    };
    const chapter: ChapterDto = {
      id: 'c1',
      seriesId: 's1',
      chapterNumber: '1',
      chapterSort: 1,
      volumeNumber: '1',
      title: 'Dog & Chainsaw',
      language: 'en',
      scanlationGroup: 'WeebCentral',
      sourceProvider: 'weebcentral',
      externalChapterId: 'wc1',
      externalUrl: 'https://weebcentral.com/chapters/wc1',
      publishedAt: '2018-12-03T00:00:00.000Z',
      monitored: true,
      status: 'missing',
      filePath: null,
      fileSize: null,
      pageCount: null,
      errorMessage: null,
      downloadedAt: null,
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
    };

    const xml = buildComicInfoXml({ series, chapter, pageCount: 22 });
    const parser = new XMLParser();
    const parsed = parser.parse(xml) as { ComicInfo: Record<string, unknown> };
    expect(parsed.ComicInfo.Series).toBe('Chainsaw Man');
    expect(parsed.ComicInfo.Number).toBe(1);
    expect(parsed.ComicInfo.Volume).toBe(1);
    expect(parsed.ComicInfo.Writer).toBe('Tatsuki Fujimoto');
    expect(parsed.ComicInfo.PageCount).toBe(22);
    expect(parsed.ComicInfo.Manga).toBe('YesAndRightToLeft');
  });

  it('writes a CBZ archive atomically with ordered pages and ComicInfo.xml', async () => {
    const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'danga-cbz-'));
    try {
      const dest = path.join(tmpDir, 'Series', 'Chapter 001.cbz');
      const result = await writeCbzArchive({
        destinationPath: dest,
        pages: [
          { index: 1, buffer: TINY_JPG, contentType: 'image/jpeg' },
          { index: 0, buffer: TINY_PNG, contentType: 'image/png' },
        ],
        comicInfoXml: '<ComicInfo><Title>Test</Title></ComicInfo>',
      });

      expect(result.pageCount).toBe(2);
      expect(result.fileSize).toBeGreaterThan(50);

      const bytes = await fs.readFile(dest);
      // ZIP local file header magic: PK\x03\x04
      expect(bytes[0]).toBe(0x50);
      expect(bytes[1]).toBe(0x4b);
      expect(bytes[2]).toBe(0x03);
      expect(bytes[3]).toBe(0x04);

      const text = bytes.toString('utf8');
      expect(text).toContain('0001.png');
      expect(text).toContain('0002.jpg');
      expect(text).toContain('ComicInfo.xml');
      expect(text).toContain('<Title>Test</Title>');
    } finally {
      await fs.rm(tmpDir, { recursive: true, force: true });
    }
  });
});
