import { describe, expect, it } from 'vitest';
import { mapMangaDexEntity } from '../src/providers/metadata/mangadex.js';
import { scoreTitleSimilarity } from '../src/providers/sources/registry.js';
import {
  parseChapterNumberFromLabel,
  parseWeebCentralChapterImagesHtml,
  parseWeebCentralChapterListHtml,
  parseWeebCentralSearchHtml,
} from '../src/providers/sources/weebcentral.js';

describe('scrapers & metadata mapping', () => {
  it('parses WeebCentral search HTML', () => {
    const html = `
      <div>
        <a href="https://weebcentral.com/series/01J76XYDRMXQ5NEQNT4R3B0Z2N/Chainsaw-Man">
          <img src="/static/covers/csm.jpg" />
          <div class="font-semibold">Chainsaw Man</div>
        </a>
        <a href="/series/01J999AAA/Chainsaw-Man-Buddy-Stories">
          <span class="font-semibold">Chainsaw Man: Buddy Stories</span>
        </a>
      </div>
    `;
    const results = parseWeebCentralSearchHtml(html);
    expect(results).toHaveLength(2);
    expect(results[0]).toMatchObject({
      provider: 'weebcentral',
      externalId: '01J76XYDRMXQ5NEQNT4R3B0Z2N',
      title: 'Chainsaw Man',
      coverUrl: 'https://weebcentral.com/static/covers/csm.jpg',
    });
    expect(results[1]?.externalUrl).toBe(
      'https://weebcentral.com/series/01J999AAA/Chainsaw-Man-Buddy-Stories',
    );
  });

  it('parses WeebCentral chapter list HTML and sorts ascending', () => {
    const html = `
      <div>
        <a href="https://weebcentral.com/chapters/CH002">
          <span>Chapter 12.5 - Special</span>
          <time datetime="2024-05-01T00:00:00Z">May 1</time>
        </a>
        <a href="/chapters/CH001">
          <span>Chapter 1</span>
          <time datetime="2024-01-01T00:00:00Z">Jan 1</time>
        </a>
      </div>
    `;
    const chapters = parseWeebCentralChapterListHtml(html);
    expect(chapters).toHaveLength(2);
    expect(chapters[0]).toMatchObject({
      externalChapterId: 'CH001',
      chapterNumber: '1',
      chapterSort: 1,
      title: null,
    });
    expect(chapters[1]).toMatchObject({
      externalChapterId: 'CH002',
      chapterNumber: '12.5',
      chapterSort: 12.5,
      title: 'Special',
    });
  });

  it('parses WeebCentral chapter images HTML and filters non-page assets', () => {
    const html = `
      <section>
        <img src="data:image/gif;base64,R0lGODlhAQABAIAAAP" />
        <img src="https://weebcentral.com/static/brand-logo.png" />
        <img src="https://cdn.weebcentral.com/manga/001.png" alt="Page 1" />
        <img data-src="https://cdn.weebcentral.com/manga/002.png" alt="Page 2" />
      </section>
    `;
    const pages = parseWeebCentralChapterImagesHtml(
      html,
      'https://weebcentral.com/chapters/CH001',
    );
    expect(pages).toHaveLength(2);
    expect(pages[0]?.url).toBe('https://cdn.weebcentral.com/manga/001.png');
    expect(pages[1]?.url).toBe('https://cdn.weebcentral.com/manga/002.png');
    expect(pages[0]?.referer).toBe('https://weebcentral.com/chapters/CH001');
  });

  it('extracts chapter numbers from varied labels', () => {
    expect(parseChapterNumberFromLabel('Chapter 42: Showdown')).toEqual({
      chapterNumber: '42',
      title: 'Showdown',
    });
    expect(parseChapterNumberFromLabel('Ch. 7.5')).toEqual({
      chapterNumber: '7.5',
      title: null,
    });
  });

  it('maps MangaDex API entity and scores title similarity', () => {
    const mapped = mapMangaDexEntity({
      id: 'md-uuid-1',
      type: 'manga',
      attributes: {
        title: { en: 'Dandadan' },
        altTitles: [{ ja: 'ダンダダン' }, { 'ja-ro': 'Dan Da Dan' }],
        description: { en: 'Ghosts and aliens.' },
        originalLanguage: 'ja',
        status: 'ongoing',
        year: 2021,
        contentRating: 'safe',
        publicationDemographic: 'shounen',
        tags: [{ id: 't1', attributes: { name: { en: 'Action' }, group: 'genre' } }],
      },
      relationships: [
        { id: 'a1', type: 'author', attributes: { name: 'Yukinobu Tatsu' } },
        { id: 'c1', type: 'cover_art', attributes: { fileName: 'cover.jpg' } },
      ],
    });

    expect(mapped.title).toBe('Dandadan');
    expect(mapped.authors).toEqual(['Yukinobu Tatsu']);
    expect(mapped.coverUrl).toBe('https://uploads.mangadex.org/covers/md-uuid-1/cover.jpg.512.jpg');
    expect(scoreTitleSimilarity('Chainsaw Man', 'Chainsaw Man')).toBe(1);
    expect(scoreTitleSimilarity('Chainsaw Man', 'Chainsaw Man: Buddy Stories')).toBeLessThan(0.75);
  });
});
