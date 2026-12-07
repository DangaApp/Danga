import { XMLBuilder } from 'fast-xml-parser';
import type { ChapterDto, SeriesDto } from '@danga/shared';

export interface ComicInfoInput {
  series: SeriesDto;
  chapter: ChapterDto;
  pageCount: number;
}

const xmlBuilder = new XMLBuilder({
  ignoreAttributes: false,
  format: true,
  indentBy: '  ',
  suppressEmptyNode: true,
});

export function buildComicInfoXml(input: ComicInfoInput): string {
  const { series, chapter, pageCount } = input;
  const publishedDate = chapter.publishedAt ? new Date(chapter.publishedAt) : null;
  const validDate = publishedDate && !Number.isNaN(publishedDate.getTime()) ? publishedDate : null;

  const comicInfo: Record<string, string | number | undefined> = {
    Title: chapter.title || `Chapter ${chapter.chapterNumber}`,
    Series: series.title,
    Number: chapter.chapterNumber,
    Volume: chapter.volumeNumber ?? undefined,
    Summary: series.description || undefined,
    Year: validDate ? validDate.getUTCFullYear() : (series.year ?? undefined),
    Month: validDate ? validDate.getUTCMonth() + 1 : undefined,
    Day: validDate ? validDate.getUTCDate() : undefined,
    Writer: series.authors.length > 0 ? series.authors.join(', ') : undefined,
    Penciller: series.artists.length > 0 ? series.artists.join(', ') : undefined,
    Genre: series.tags.length > 0 ? series.tags.join(', ') : undefined,
    Web: chapter.externalUrl ?? undefined,
    PageCount: pageCount,
    LanguageISO: chapter.language || series.preferredLanguage,
    Manga: 'YesAndRightToLeft',
    ScanInformation: chapter.scanlationGroup ?? chapter.sourceProvider ?? undefined,
    Notes: `Downloaded by Danga (${chapter.sourceProvider ?? 'unknown'})`,
  };

  // Strip undefined keys cleanly
  const cleaned: Record<string, string | number> = {};
  for (const [k, v] of Object.entries(comicInfo)) {
    if (v !== undefined && v !== '') {
      cleaned[k] = v;
    }
  }

  const xmlBody = xmlBuilder.build({
    ComicInfo: {
      '@_xmlns:xsi': 'http://www.w3.org/2001/XMLSchema-instance',
      '@_xmlns:xsd': 'http://www.w3.org/2001/XMLSchema',
      ...cleaned,
    },
  });

  return `<?xml version="1.0" encoding="utf-8"?>\n${xmlBody}`;
}
