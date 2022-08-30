import { Manga } from "../models/mangas/Manga";
import { Chapter } from "../models/mangas/Chapter";
import { Page } from "../models/mangas/Page";
import { Title } from "../models/mangas/Title";

import { Logger } from "../utils/logger";
import { Time } from "../utils/time";

export abstract class Source {
  private mangasCache: Array<Title | undefined> = [];
  private timeOfLastUpdate: number = 0;

  constructor(private name: string, private url: string) {}

  abstract fetchTitles(): Promise<Array<Title | undefined>>;

  abstract fetchManga(mangaId: string): Promise<Manga>;

  abstract fetchChapters(mangaId: string): Promise<Array<Chapter>>;

  abstract fetchPages(chapter: Chapter): Promise<Array<Page>>;

  clearMangasCache(): void {
    this.mangasCache = [];
  }

  async getMangas(forceDownload: boolean = false): Promise<Array<Title | undefined>> {
    // Force redownload the cache if the cache is older than an hour
    let timeSinceUpdate = Time.timeSince(this.timeOfLastUpdate);
    if (timeSinceUpdate > 3600000) {
      forceDownload = true;
    }
    // Return the cached Mangas
    if (this.mangasCache.length > 0 && !forceDownload) {
      Logger.debug("Sending cached mangas");
      return this.mangasCache;
    }
    Logger.debug("Downloading mangas");

    // Download the manga list since the cache was empty
    try {
      this.mangasCache = await this.fetchTitles();
      this.timeOfLastUpdate = Time.getCurrentTime().getTime();
    } catch (err) {
      Logger.error(err, "getMangas");
    }
    return this.mangasCache;
  }

  get Name() {
    return this.name;
  }

  get Url() {
    return this.url;
  }
}
