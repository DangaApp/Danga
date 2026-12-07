import fs from 'node:fs/promises';
import path from 'node:path';
import type { MetadataSearchResultDto, SeriesStatus } from '@danga/shared';
import { TokenBucketRateLimiter, TtlCache } from '../rateLimiter.js';

const MANGADEX_API_BASE = 'https://api.mangadex.org';
const MANGADEX_COVERS_BASE = 'https://uploads.mangadex.org/covers';
const USER_AGENT = 'Danga/0.1.0 (https://github.com/local/danga)';

interface MdLocalizedMap {
  [lang: string]: string;
}

interface MdRelationship {
  id: string;
  type: string;
  attributes?: Record<string, unknown>;
}

interface MdMangaEntity {
  id: string;
  type: 'manga';
  attributes: {
    title: MdLocalizedMap;
    altTitles: MdLocalizedMap[];
    description: MdLocalizedMap;
    originalLanguage: string | null;
    status: string | null;
    year: number | null;
    contentRating: string | null;
    publicationDemographic: string | null;
    tags: Array<{
      id: string;
      attributes: {
        name: MdLocalizedMap;
        group: string;
      };
    }>;
  };
  relationships: MdRelationship[];
}

export interface MdChapterEntry {
  externalChapterId: string;
  externalUrl: string;
  chapterNumber: string;
  volumeNumber: string | null;
  title: string | null;
  language: string;
  scanlationGroup: string | null;
  publishedAt: string | null;
  pages: number;
  externalOnlyUrl: string | null;
}

function pickLocalized(map: MdLocalizedMap | undefined, preferred = 'en'): string {
  if (!map) return '';
  if (map[preferred]) return map[preferred]!;
  if (map.en) return map.en;
  if (map['ja-ro']) return map['ja-ro'];
  const first = Object.values(map)[0];
  return first ?? '';
}

function mapStatus(raw: string | null | undefined): SeriesStatus {
  if (raw === 'ongoing' || raw === 'completed' || raw === 'hiatus' || raw === 'cancelled') {
    return raw;
  }
  return 'unknown';
}

export function mapMangaDexEntity(entity: MdMangaEntity): MetadataSearchResultDto {
  const attr = entity.attributes;
  const title = pickLocalized(attr.title, 'en') || 'Untitled';
  const altTitles = Array.from(
    new Set(
      (attr.altTitles ?? [])
        .flatMap((m) => Object.values(m))
        .map((s) => s.trim())
        .filter((s) => s && s !== title),
    ),
  );

  const authors: string[] = [];
  const artists: string[] = [];
  let coverFileName: string | null = null;

  for (const rel of entity.relationships ?? []) {
    const name = typeof rel.attributes?.name === 'string' ? rel.attributes.name : null;
    if (rel.type === 'author' && name && !authors.includes(name)) {
      authors.push(name);
    } else if (rel.type === 'artist' && name && !artists.includes(name)) {
      artists.push(name);
    } else if (rel.type === 'cover_art') {
      const fileName = rel.attributes?.fileName;
      if (typeof fileName === 'string' && fileName) {
        coverFileName = fileName;
      }
    }
  }

  const tags = (attr.tags ?? [])
    .map((t) => pickLocalized(t.attributes?.name, 'en'))
    .filter(Boolean);

  return {
    mangadexId: entity.id,
    title,
    altTitles,
    description: pickLocalized(attr.description, 'en'),
    status: mapStatus(attr.status),
    year: attr.year ?? null,
    authors,
    artists,
    tags,
    demographic: attr.publicationDemographic ?? null,
    contentRating: attr.contentRating ?? null,
    originalLanguage: attr.originalLanguage ?? null,
    coverUrl: coverFileName ? `${MANGADEX_COVERS_BASE}/${entity.id}/${coverFileName}.512.jpg` : null,
  };
}

export class MangaDexMetadataProvider {
  private readonly limiter = new TokenBucketRateLimiter(350);
  private readonly searchCache = new TtlCache<MetadataSearchResultDto[]>(5 * 60 * 1000);
  private readonly detailCache = new TtlCache<MetadataSearchResultDto>(10 * 60 * 1000);

  constructor(private readonly fetchFn: typeof fetch = fetch) {}

  private async requestJson<T>(url: string, attempt = 0): Promise<T> {
    return this.limiter.schedule(async () => {
      const res = await this.fetchFn(url, {
        headers: {
          'User-Agent': USER_AGENT,
          Accept: 'application/json',
        },
        signal: AbortSignal.timeout(20_000),
      });

      if ((res.status === 429 || res.status >= 500) && attempt < 2) {
        const retryAfterHeader = res.headers.get('retry-after');
        const waitMs = retryAfterHeader ? Number(retryAfterHeader) * 1000 || 1500 : 1200 * (attempt + 1);
        await new Promise((r) => setTimeout(r, Math.min(waitMs, 5000)));
        return this.requestJson<T>(url, attempt + 1);
      }

      if (!res.ok) {
        const body = await res.text().catch(() => '');
        throw new Error(`MangaDex API ${res.status} ${res.statusText}: ${body.slice(0, 200)}`);
      }
      return (await res.json()) as T;
    });
  }

  async searchManga(query: string, limit = 20): Promise<MetadataSearchResultDto[]> {
    const trimmed = query.trim();
    if (!trimmed) return [];
    const cacheKey = `${trimmed.toLowerCase()}:${limit}`;
    const cached = this.searchCache.get(cacheKey);
    if (cached) return cached;

    const params = new URLSearchParams({
      title: trimmed,
      limit: String(Math.min(limit, 50)),
    });
    params.append('includes[]', 'cover_art');
    params.append('includes[]', 'author');
    params.append('includes[]', 'artist');
    params.append('contentRating[]', 'safe');
    params.append('contentRating[]', 'suggestive');
    params.append('contentRating[]', 'erotica');
    params.append('order[relevance]', 'desc');

    const json = await this.requestJson<{ data: MdMangaEntity[] }>(
      `${MANGADEX_API_BASE}/manga?${params.toString()}`,
    );
    const results = (json.data ?? []).map(mapMangaDexEntity);
    this.searchCache.set(cacheKey, results);
    for (const item of results) {
      this.detailCache.set(item.mangadexId, item);
    }
    return results;
  }

  async getMangaDetails(mangadexId: string): Promise<MetadataSearchResultDto> {
    const cached = this.detailCache.get(mangadexId);
    if (cached) return cached;

    const params = new URLSearchParams();
    params.append('includes[]', 'cover_art');
    params.append('includes[]', 'author');
    params.append('includes[]', 'artist');

    const json = await this.requestJson<{ data: MdMangaEntity }>(
      `${MANGADEX_API_BASE}/manga/${encodeURIComponent(mangadexId)}?${params.toString()}`,
    );
    const mapped = mapMangaDexEntity(json.data);
    this.detailCache.set(mangadexId, mapped);
    return mapped;
  }

  async getChapterFeed(mangadexId: string, language = 'en'): Promise<MdChapterEntry[]> {
    const entries: MdChapterEntry[] = [];
    const limit = 100;
    let offset = 0;
    let total = 1;

    while (offset < total && offset < 2000) {
      const params = new URLSearchParams({
        limit: String(limit),
        offset: String(offset),
      });
      params.append('translatedLanguage[]', language);
      params.append('includes[]', 'scanlation_group');
      params.append('order[chapter]', 'asc');
      params.append('contentRating[]', 'safe');
      params.append('contentRating[]', 'suggestive');
      params.append('contentRating[]', 'erotica');

      const json = await this.requestJson<{
        data: Array<{
          id: string;
          attributes: {
            chapter: string | null;
            volume: string | null;
            title: string | null;
            translatedLanguage: string;
            publishAt: string | null;
            pages: number;
            externalUrl: string | null;
          };
          relationships: MdRelationship[];
        }>;
        total: number;
      }>(`${MANGADEX_API_BASE}/manga/${encodeURIComponent(mangadexId)}/feed?${params.toString()}`);

      total = json.total ?? 0;
      const batch = json.data ?? [];
      if (batch.length === 0) break;

      for (const ch of batch) {
        const chapterNum = ch.attributes.chapter?.trim();
        if (!chapterNum) continue; // skip unnumbered/oneshot metadata-only entries unless numbered
        const groupRel = ch.relationships?.find((r) => r.type === 'scanlation_group');
        const scanlationGroup =
          typeof groupRel?.attributes?.name === 'string' ? groupRel.attributes.name : null;

        entries.push({
          externalChapterId: ch.id,
          externalUrl: `https://mangadex.org/chapter/${ch.id}`,
          chapterNumber: chapterNum,
          volumeNumber: ch.attributes.volume?.trim() || null,
          title: ch.attributes.title?.trim() || null,
          language: ch.attributes.translatedLanguage || language,
          scanlationGroup,
          publishedAt: ch.attributes.publishAt ?? null,
          pages: ch.attributes.pages ?? 0,
          externalOnlyUrl: ch.attributes.externalUrl ?? null,
        });
      }
      offset += batch.length;
    }

    return entries;
  }

  async downloadCover(coverUrl: string, destPath: string): Promise<string | null> {
    try {
      const res = await this.fetchFn(coverUrl, {
        headers: { 'User-Agent': USER_AGENT },
        signal: AbortSignal.timeout(20_000),
      });
      if (!res.ok) return null;
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length === 0) return null;
      await fs.mkdir(path.dirname(destPath), { recursive: true });
      await fs.writeFile(destPath, buf);
      return destPath;
    } catch {
      return null;
    }
  }
}
