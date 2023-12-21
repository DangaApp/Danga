import Chapter from "../models/mangas/Chapter";
import ChapterSource from "../models/mangas/ChapterSource";
import Page from "../models/mangas/Page";
import Title from "../models/mangas/Title";

import Stumper from "stumper";
import Time from "../utils/Time";

export abstract class Source {
  private mangasCache: Array<Title> = [];
  private timeOfLastUpdate = 0;

  constructor(readonly name: string, readonly url: string) {}

  /**
   * Gets a list of all of the available titles
   * @returns A promise for a list of titles
   */
  abstract fetchTitles(): Promise<Array<Title>>;

  /**
   * Gets a list of chapters that are available for the manga
   * @param mangaId - The id of the manga to fetch the chapters of
   * @returns A promise for a list of chapters
   */
  abstract fetchChapters(mangaId: string): Promise<Array<Chapter>>;

  /**
   * Gets a list of pages that are available for a specific chapter
   * @param chapterTitle - The title of the chapter to get the pages for
   * @param chapterSource - The chapter source for the chapter to get the pages for
   * @returns A promise for a list of pages
   */
  abstract fetchPages(chapterTitle: string, chapterSource: ChapterSource): Promise<Array<Page>>;

  /**
   * Clears the manga cache
   */
  clearMangasCache(): void {
    this.mangasCache = [];
  }

  /**
   * Gets the available titles for a source.
   * Will use the cache if it has been within an hour of the last title download.
   * @param forceDownload - Whether to force download the list of titles rather than using the cache. Defaults to false.
   * @returns A promise for a list of titles
   */
  async fetchTitlesWithCache(forceDownload = false): Promise<Array<Title>> {
    // Force redownload the cache if the cache is older than an hour
    const timeSinceUpdate = Time.timeSince(this.timeOfLastUpdate);
    if (timeSinceUpdate > 3600000) {
      forceDownload = true;
    }
    // Return the cached Mangas
    if (this.mangasCache.length > 0 && !forceDownload) {
      Stumper.debug("Sending cached titles");
      return this.mangasCache;
    }
    Stumper.debug("Downloading titles");

    // Download the manga list since the cache was empty
    try {
      this.mangasCache = await this.fetchTitles();
      this.timeOfLastUpdate = Time.getCurrentTime().getTime();
    } catch (err) {
      Stumper.error(err, "getTitles");
    }
    return this.mangasCache;
  }
}
