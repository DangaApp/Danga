import type { SourceProviderId, SourceSearchResultDto } from '@danga/shared';

export interface SourceChapterEntry {
  provider: SourceProviderId;
  externalChapterId: string;
  externalUrl: string;
  chapterNumber: string;
  chapterSort: number;
  volumeNumber: string | null;
  title: string | null;
  language: string;
  scanlationGroup: string | null;
  publishedAt: string | null;
}

export interface SourcePageAsset {
  index: number;
  url: string;
  referer?: string;
}

export interface MangaSourceProvider {
  readonly id: SourceProviderId;
  readonly displayName: string;
  readonly supportsSearch: boolean;
  searchSeries(query: string): Promise<SourceSearchResultDto[]>;
  getChapters(externalSeriesId: string, language?: string): Promise<SourceChapterEntry[]>;
  getChapterPages(externalChapterId: string): Promise<SourcePageAsset[]>;
  downloadPage(asset: SourcePageAsset): Promise<{ buffer: Buffer; contentType: string }>;
}

export function parseChapterSort(raw: string): number {
  const cleaned = raw.trim();
  const num = Number.parseFloat(cleaned);
  return Number.isFinite(num) ? num : 0;
}
