import { IMonitoredManga } from "../database/schema/monitored";
import { ISourceChapter, ISourceMangaAvailability, ISourcePage, ISourceVolume, Source } from "./Source";
import { Mangadex } from "../utils/Mangadex/Mangadex";

export class MangadexSource extends Source {
  constructor() {
    super("Mangadex");
  }

  public async findMangaAvailibiliy(manga: IMonitoredManga): Promise<ISourceMangaAvailability | null> {
    const { chapters, volumes } = await Mangadex.getChapterAndVolumeInfo(manga.id);

    return {
      mangadexId: manga.id,
      sourceId: manga.id,
      source: this.getSourceName(),
      availableVolumes: Array.from(volumes),
      availableChapters: Array.from(chapters),
    };
  }

  protected async getChapter(manga: ISourceMangaAvailability, chapter: number): Promise<ISourceChapter> {
    const feed = await Mangadex.getMangaFeed(manga.mangadexId);

    const chapters = feed.filter((c) => c.chapter && parseInt(c.chapter) === chapter);

    chapters.sort((a, b) => b.version - a.version);

    const selectedChapter = chapters[0];

    let fullBandwidthPages: string[];
    let lowBandwidthPages: string[];

    fullBandwidthPages = await selectedChapter.getReadablePages(false, false);
    if (fullBandwidthPages.length === 0) {
      fullBandwidthPages = await selectedChapter.getReadablePages(false, true);
    }

    lowBandwidthPages = await selectedChapter.getReadablePages(true, true);
    if (lowBandwidthPages.length === 0) {
      lowBandwidthPages = await selectedChapter.getReadablePages(true, false);
    }

    const sourcePages: ISourcePage[] = [];
    if (fullBandwidthPages.length === lowBandwidthPages.length) {
      for (let i = 0; i < fullBandwidthPages.length; i++) {
        const page: ISourcePage = {
          mangadexId: manga.mangadexId,
          sourceId: manga.sourceId,
          source: manga.source,
          volumeNumber: parseInt(selectedChapter.volume || "0"),
          chapterNumber: chapter,
          pageNumber: i + 1,
          imageLink: fullBandwidthPages[i],
          lowBandwidthImageLink: lowBandwidthPages[i],
        };
        sourcePages.push(page);
      }
    }

    return {
      mangadexId: manga.mangadexId,
      sourceId: manga.sourceId,
      source: manga.source,
      chapterNumber: chapter,
      chapterId: chapters[0].id,
      pages: sourcePages,
    };
  }

  protected async getVolume(manga: ISourceMangaAvailability, volume: number): Promise<ISourceVolume> {
    const feed = await Mangadex.getMangaFeed(manga.mangadexId);

    const volumes = feed.filter((c) => c.volume && parseInt(c.volume) === volume);

    const chapters: Set<number> = new Set();

    for (const volume of volumes) {
      chapters.add(parseInt(volume.chapter || "0"));
    }

    const sortedChapters = Array.from(chapters).sort((a, b) => b - a);

    return {
      mangadexId: manga.mangadexId,
      sourceId: manga.sourceId,
      source: manga.source,
      volumeNumber: volume,
      chapters: await this.getChapters(manga, sortedChapters),
    };
  }
}
