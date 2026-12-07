import type { SourceSearchResultDto } from '@danga/shared';
import type { MangaDexMetadataProvider } from '../metadata/mangadex.js';
import { TokenBucketRateLimiter } from '../rateLimiter.js';
import {
  parseChapterSort,
  type MangaSourceProvider,
  type SourceChapterEntry,
  type SourcePageAsset,
} from './types.js';

const MANGADEX_API_BASE = 'https://api.mangadex.org';
const USER_AGENT = 'Danga/0.1.0 (https://github.com/local/danga)';

interface AtHomeResponse {
  baseUrl: string;
  chapter: {
    hash: string;
    data: string[];
    dataSaver: string[];
  };
}

export class MangaDexSourceProvider implements MangaSourceProvider {
  readonly id = 'mangadex' as const;
  readonly displayName = 'MangaDex';
  readonly supportsSearch = true;

  private readonly limiter = new TokenBucketRateLimiter(350);

  constructor(
    private readonly metadata: MangaDexMetadataProvider,
    private readonly fetchFn: typeof fetch = fetch,
  ) {}

  async searchSeries(query: string): Promise<SourceSearchResultDto[]> {
    const items = await this.metadata.searchManga(query, 15);
    return items.map((m) => ({
      provider: 'mangadex',
      externalId: m.mangadexId,
      externalUrl: `https://mangadex.org/title/${m.mangadexId}`,
      title: m.title,
      coverUrl: m.coverUrl,
      author: m.authors[0] ?? null,
      status: m.status,
    }));
  }

  async getChapters(externalSeriesId: string, language = 'en'): Promise<SourceChapterEntry[]> {
    const feed = await this.metadata.getChapterFeed(externalSeriesId, language);
    return feed
      .filter((ch) => !ch.externalOnlyUrl && ch.pages > 0)
      .map((ch) => ({
        provider: 'mangadex',
        externalChapterId: ch.externalChapterId,
        externalUrl: ch.externalUrl,
        chapterNumber: ch.chapterNumber,
        chapterSort: parseChapterSort(ch.chapterNumber),
        volumeNumber: ch.volumeNumber,
        title: ch.title,
        language: ch.language,
        scanlationGroup: ch.scanlationGroup,
        publishedAt: ch.publishedAt,
      }));
  }

  async getChapterPages(externalChapterId: string): Promise<SourcePageAsset[]> {
    return this.limiter.schedule(async () => {
      const res = await this.fetchFn(
        `${MANGADEX_API_BASE}/at-home/server/${encodeURIComponent(externalChapterId)}`,
        {
          headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
          signal: AbortSignal.timeout(20_000),
        },
      );
      if (!res.ok) {
        throw new Error(`MangaDex@Home HTTP ${res.status} for chapter ${externalChapterId}`);
      }
      const json = (await res.json()) as AtHomeResponse;
      const files = json.chapter.data ?? [];
      if (files.length === 0) {
        throw new Error(`MangaDex chapter ${externalChapterId} has no downloadable pages`);
      }
      return files.map((file, index) => ({
        index,
        url: `${json.baseUrl}/data/${json.chapter.hash}/${file}`,
        referer: 'https://mangadex.org/',
      }));
    });
  }

  async downloadPage(asset: SourcePageAsset): Promise<{ buffer: Buffer; contentType: string }> {
    const res = await this.fetchFn(asset.url, {
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'image/*,*/*;q=0.8',
      },
      signal: AbortSignal.timeout(30_000),
    });
    if (!res.ok) {
      throw new Error(`MangaDex page download failed (${res.status}): ${asset.url}`);
    }
    const buffer = Buffer.from(await res.arrayBuffer());
    const contentType = res.headers.get('content-type') ?? 'image/jpeg';
    return { buffer, contentType };
  }
}
