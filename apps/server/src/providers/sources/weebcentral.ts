import * as cheerio from 'cheerio';
import type { SourceSearchResultDto } from '@danga/shared';
import { TokenBucketRateLimiter } from '../rateLimiter.js';
import type { PlaywrightBrowserPool } from './browserPool.js';
import { parseChapterSort, type MangaSourceProvider, type SourceChapterEntry, type SourcePageAsset } from './types.js';

const WEEBCENTRAL_BASE = 'https://weebcentral.com';
const USER_AGENT =
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

export function parseChapterNumberFromLabel(label: string): {
  chapterNumber: string;
  title: string | null;
} {
  const normalized = label.replace(/\s+/g, ' ').trim();
  // Match patterns like "Chapter 123", "Ch. 12.5 - Title", "Episode 4: Name", "#10"
  const match = /(?:chapter|ch\.?|episode|ep\.?|#)\s*(\d+(?:\.\d+)?)(?:\s*[-:]\s*(.+))?$/i.exec(
    normalized,
  );
  if (match && match[1]) {
    return {
      chapterNumber: match[1],
      title: match[2]?.trim() || null,
    };
  }
  const numFallback = /(\d+(?:\.\d+)?)/.exec(normalized);
  if (numFallback && numFallback[1]) {
    return {
      chapterNumber: numFallback[1],
      title: null,
    };
  }
  return {
    chapterNumber: normalized || '0',
    title: null,
  };
}

export function parseWeebCentralSearchHtml(html: string): SourceSearchResultDto[] {
  const $ = cheerio.load(html);
  const results: SourceSearchResultDto[] = [];
  const seen = new Set<string>();

  $('a[href*="/series/"]').each((_idx, el) => {
    const anchor = $(el);
    const href = anchor.attr('href') ?? '';
    const match = /\/series\/([A-Za-z0-9]+)(?:\/([^/?#]+))?/.exec(href);
    if (!match || !match[1]) return;

    const externalId = match[1];
    if (seen.has(externalId)) return;

    const titleEl = anchor.find('div.font-semibold, span.font-semibold, h2, h3, .text-ellipsis').first();
    const rawTitle = (titleEl.text() || anchor.text()).replace(/\s+/g, ' ').trim();
    if (!rawTitle) return;

    seen.add(externalId);
    const img = anchor.find('img').first();
    const coverSrc = img.attr('src') || img.attr('data-src') || null;
    const externalUrl = href.startsWith('http') ? href : `${WEEBCENTRAL_BASE}${href}`;

    results.push({
      provider: 'weebcentral',
      externalId,
      externalUrl,
      title: rawTitle,
      coverUrl: coverSrc
        ? coverSrc.startsWith('http')
          ? coverSrc
          : `${WEEBCENTRAL_BASE}${coverSrc}`
        : null,
      author: null,
      status: null,
    });
  });

  return results;
}

export function parseWeebCentralChapterListHtml(html: string): SourceChapterEntry[] {
  const $ = cheerio.load(html);
  const chapters: SourceChapterEntry[] = [];
  const seen = new Set<string>();

  $('a[href*="/chapters/"]').each((_idx, el) => {
    const anchor = $(el);
    const href = anchor.attr('href') ?? '';
    const match = /\/chapters\/([A-Za-z0-9]+)/.exec(href);
    if (!match || !match[1]) return;

    const externalChapterId = match[1];
    if (seen.has(externalChapterId)) return;
    seen.add(externalChapterId);

    const timeEl = anchor.find('time[datetime]').first();
    const publishedAt = timeEl.attr('datetime') ?? null;

    // Extract label text excluding <time> and utility badges
    const cloned = anchor.clone();
    cloned.find('time, svg').remove();
    const labelText = cloned
      .find('span')
      .map((_i, span) => $(span).text().trim())
      .get()
      .filter((t) => t && !/^last read$/i.test(t) && !/^new$/i.test(t))
      .join(' ')
      .trim();

    const fallbackText = cloned.text().replace(/\s+/g, ' ').trim();
    const label = labelText || fallbackText;
    const { chapterNumber, title } = parseChapterNumberFromLabel(label);
    const externalUrl = href.startsWith('http') ? href : `${WEEBCENTRAL_BASE}${href}`;

    chapters.push({
      provider: 'weebcentral',
      externalChapterId,
      externalUrl,
      chapterNumber,
      chapterSort: parseChapterSort(chapterNumber),
      volumeNumber: null,
      title,
      language: 'en',
      scanlationGroup: 'WeebCentral',
      publishedAt,
    });
  });

  chapters.sort((a, b) => a.chapterSort - b.chapterSort);
  return chapters;
}

export function parseWeebCentralChapterImagesHtml(
  html: string,
  chapterUrl: string,
): SourcePageAsset[] {
  const $ = cheerio.load(html);
  const urls: string[] = [];
  const seen = new Set<string>();

  $('img').each((_idx, el) => {
    const img = $(el);
    const alt = (img.attr('alt') ?? '').toLowerCase();
    const src = (img.attr('src') || img.attr('data-src') || '').trim();
    if (!src) return;
    if (src.startsWith('data:') || src.includes('brand') || src.includes('avatar')) return;
    if (alt.includes('cover') && !alt.includes('page')) return;

    const absolute = src.startsWith('http') ? src : `${WEEBCENTRAL_BASE}${src}`;
    if (!seen.has(absolute)) {
      seen.add(absolute);
      urls.push(absolute);
    }
  });

  return urls.map((url, index) => ({
    index,
    url,
    referer: chapterUrl,
  }));
}

function looksBlockedHtml(html: string): boolean {
  const lower = html.toLowerCase();
  return (
    lower.includes('just a moment...') ||
    lower.includes('cf-browser-verification') ||
    lower.includes('attention required! | cloudflare') ||
    lower.includes('enable javascript and cookies to continue')
  );
}

export class WeebCentralProvider implements MangaSourceProvider {
  readonly id = 'weebcentral' as const;
  readonly displayName = 'WeebCentral';
  readonly supportsSearch = true;

  private readonly limiter = new TokenBucketRateLimiter(600);

  constructor(
    private readonly browserPool: PlaywrightBrowserPool,
    private readonly usePlaywrightFallback: () => boolean = () => true,
    private readonly fetchFn: typeof fetch = fetch,
  ) {}

  private async fetchHtml(url: string, options?: { referer?: string; waitForSelector?: string }): Promise<string> {
    return this.limiter.schedule(async () => {
      try {
        const res = await this.fetchFn(url, {
          headers: {
            'User-Agent': USER_AGENT,
            Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Accept-Language': 'en-US,en;q=0.9',
            ...(options?.referer ? { Referer: options.referer } : {}),
          },
          signal: AbortSignal.timeout(20_000),
        });
        if (res.ok) {
          const html = await res.text();
          if (!looksBlockedHtml(html)) {
            return html;
          }
        } else if (res.status !== 403 && res.status !== 503 && res.status !== 429) {
          throw new Error(`WeebCentral HTTP ${res.status} for ${url}`);
        }
      } catch (err) {
        if (!this.usePlaywrightFallback() || !this.browserPool.isAvailable()) {
          throw err;
        }
      }

      if (!this.usePlaywrightFallback() || !this.browserPool.isAvailable()) {
        throw new Error(`WeebCentral blocked or unreachable for ${url} (Playwright fallback disabled/unavailable)`);
      }

      return this.browserPool.withPage(async (page) => {
        await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30_000 });
        if (options?.waitForSelector) {
          await page.waitForSelector(options.waitForSelector, { timeout: 15_000 }).catch(() => undefined);
        } else {
          await page.waitForTimeout(1500);
        }
        return page.content();
      });
    });
  }

  async searchSeries(query: string): Promise<SourceSearchResultDto[]> {
    const trimmed = query.trim();
    if (!trimmed) return [];

    // WeebCentral HTMX search endpoint
    const searchDataUrl = `${WEEBCENTRAL_BASE}/search/data?text=${encodeURIComponent(trimmed)}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&display_mode=Full+Display`;
    try {
      const html = await this.fetchHtml(searchDataUrl, {
        referer: `${WEEBCENTRAL_BASE}/search`,
        waitForSelector: 'a[href*="/series/"]',
      });
      const parsed = parseWeebCentralSearchHtml(html);
      if (parsed.length > 0) return parsed;
    } catch {
      // Fall back to full search page below
    }

    const pageUrl = `${WEEBCENTRAL_BASE}/search?text=${encodeURIComponent(trimmed)}`;
    const html = await this.fetchHtml(pageUrl, { waitForSelector: 'a[href*="/series/"]' });
    return parseWeebCentralSearchHtml(html);
  }

  async getChapters(externalSeriesId: string): Promise<SourceChapterEntry[]> {
    const fullListUrl = `${WEEBCENTRAL_BASE}/series/${encodeURIComponent(externalSeriesId)}/full-chapter-list`;
    const html = await this.fetchHtml(fullListUrl, {
      referer: `${WEEBCENTRAL_BASE}/series/${encodeURIComponent(externalSeriesId)}`,
      waitForSelector: 'a[href*="/chapters/"]',
    });
    const chapters = parseWeebCentralChapterListHtml(html);
    if (chapters.length > 0) {
      return chapters;
    }

    // Fallback to main series page if full-chapter-list returns empty
    const seriesHtml = await this.fetchHtml(
      `${WEEBCENTRAL_BASE}/series/${encodeURIComponent(externalSeriesId)}`,
      { waitForSelector: 'a[href*="/chapters/"]' },
    );
    return parseWeebCentralChapterListHtml(seriesHtml);
  }

  async getChapterPages(externalChapterId: string): Promise<SourcePageAsset[]> {
    const chapterUrl = `${WEEBCENTRAL_BASE}/chapters/${encodeURIComponent(externalChapterId)}`;
    const imagesFragmentUrl = `${chapterUrl}/images?is_prev=False&current_page=1&reading_style=long_strip`;

    try {
      const fragmentHtml = await this.fetchHtml(imagesFragmentUrl, {
        referer: chapterUrl,
        waitForSelector: 'img',
      });
      const pages = parseWeebCentralChapterImagesHtml(fragmentHtml, chapterUrl);
      if (pages.length > 0) {
        return pages;
      }
    } catch {
      // Fallback to Playwright full chapter render below
    }

    if (!this.usePlaywrightFallback() || !this.browserPool.isAvailable()) {
      throw new Error(`Could not extract pages for WeebCentral chapter ${externalChapterId}`);
    }

    const renderedHtml = await this.browserPool.withPage(async (page) => {
      await page.goto(chapterUrl, { waitUntil: 'networkidle', timeout: 35_000 });
      await page.waitForSelector('section img, main img', { timeout: 15_000 }).catch(() => undefined);
      return page.content();
    });

    const pages = parseWeebCentralChapterImagesHtml(renderedHtml, chapterUrl);
    if (pages.length === 0) {
      throw new Error(`No page images found on WeebCentral chapter ${externalChapterId}`);
    }
    return pages;
  }

  async downloadPage(asset: SourcePageAsset): Promise<{ buffer: Buffer; contentType: string }> {
    const res = await this.fetchFn(asset.url, {
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
        Referer: asset.referer ?? `${WEEBCENTRAL_BASE}/`,
      },
      signal: AbortSignal.timeout(30_000),
    });

    if (!res.ok) {
      throw new Error(`Failed downloading image ${asset.url}: HTTP ${res.status}`);
    }
    const buffer = Buffer.from(await res.arrayBuffer());
    const contentType = res.headers.get('content-type') ?? 'image/jpeg';
    return { buffer, contentType };
  }
}
