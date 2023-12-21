import MFA from "mangadex-full-api";
import SettingsDB from "../../providers/settings.database";
import { MangaDexTitle, MangaDexCover, MangaDexSearchResults } from "../../models/mangas/MangaDex";
import Sleep from "../Sleep";
import Cache from "../Cache";

export class MangaIndex {
  private username: string;
  private password: string;

  constructor() {
    const db = SettingsDB.getInstance();
    this.username = db.getMangaDexUsername();
    this.password = db.getMangaDexPassword();
  }

  private login(): Promise<void> {
    return MFA.login(this.username, this.password);
  }

  async getMangaFromId(id: string): Promise<MangaDexTitle> {
    const manga = new MangaDexTitle(await MFA.Manga.get(id));
    await manga.waitUnitReady();
    return manga;
  }

  async getTitleList(page: number, pageSize: number): Promise<MangaDexSearchResults> {
    const offset = pageSize * (page - 1);
    const searchTerm = "";

    const caches = Cache.getInstance();

    if (!caches.hasPage(searchTerm, page)) {
      const pageCache = caches.getPage(searchTerm, page)!;
      return new MangaDexSearchResults(pageCache.pageCache.pageContents, pageCache.totalResult);
    }

    await this.login();
    const res = await MFA.Manga.search({ offset: offset, limit: pageSize }, true);
    const totalResults: number = await MFA.Manga.getTotalSearchResults({ offset: offset, limit: pageSize });

    const results = await this.mangaToMangaDexTitle(res);

    caches.addPage(searchTerm, page, results, totalResults);

    return new MangaDexSearchResults(results, totalResults);
  }

  async searchTitle(searchTerm: string, page: number, pageSize: number): Promise<MangaDexSearchResults> {
    const offset = pageSize * (page - 1);

    const caches = Cache.getInstance();
    if (!caches.hasPage(searchTerm, page)) {
      const pageCache = caches.getPage(searchTerm, page)!;
      return new MangaDexSearchResults(pageCache.pageCache.pageContents, pageCache.totalResult);
    }

    await this.login();
    const res = await MFA.Manga.search({ title: searchTerm, offset: offset, limit: pageSize });
    const totalResults: number = await MFA.Manga.getTotalSearchResults({ title: searchTerm });

    const results = await this.mangaToMangaDexTitle(res);

    caches.addPage(searchTerm, page, results, totalResults);

    return new MangaDexSearchResults(results, totalResults);
  }

  async getMangaCovers(): Promise<Array<MangaDexCover>> {
    const limit = 100;

    await this.login();
    const covers: Array<MangaDexCover> = [];
    const awardWinningTag = await MFA.Manga.getTag("0a39b5a1-b235-4886-a747-1d05d216532d");
    if (awardWinningTag) {
      const mangas = await MFA.Manga.search({
        includedTags: [awardWinningTag],
        limit: limit,
        order: { followedCount: "desc" },
      });
      const coverIds = mangas.map((val) => val.mainCover.id);
      const mCovers = await MFA.Cover.getMultiple(...coverIds);
      const sorted = mCovers.sort(
        (a, b) => mangas.findIndex((val) => val.id == a.manga.id) - mangas.findIndex((val) => val.id == b.manga.id)
      );
      sorted.forEach((val) => covers.push(new MangaDexCover(val)));
    }
    return covers;
  }

  async getMultipleTitles(ids: Array<string>): Promise<Array<MangaDexTitle>> {
    const caches = Cache.getInstance();

    const nonCachedIds = ids.filter((id) => {
      return !caches.isMangaCached(id);
    });

    const mangas: Array<MangaDexTitle> = [];
    for (let i = 0; i < nonCachedIds.length; i++) {
      const mangaCache = caches.getMangaCache(nonCachedIds[i])!;
      mangas.push(mangaCache.manga);
    }

    await this.login();
    const uncachedUnconvertedMangas = await MFA.Manga.getMultiple(...ids);
    const uncachedMangas = await this.mangaToMangaDexTitle(uncachedUnconvertedMangas);

    caches.addMangasToCache(uncachedMangas);

    mangas.push(...uncachedMangas);

    return mangas;
  }

  private async mangaToMangaDexTitle(mangas: Array<MFA.Manga>): Promise<Array<MangaDexTitle>> {
    return new Promise<Array<MangaDexTitle>>(async (resolve) => {
      const titles: Array<MangaDexTitle> = mangas.map((manga) => new MangaDexTitle(manga));
      while (!titles.every((val) => val.isReady())) {
        await Sleep.sleepMilliSec(100);
      }

      resolve(titles);
    });
  }
}
