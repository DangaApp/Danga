import MFA from "mangadex-full-api";
import SettingsDB from "../../providers/settings.database";
import { MangaDexTitle, MangaDexCover, MangaDexSearchResults } from "../../models/mangas/MangaDex";
import Sleep from "../Sleep";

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
    return new MangaDexTitle(await MFA.Manga.get(id));
  }

  async getTitleList(page: number, pageSize: number): Promise<MangaDexSearchResults> {
    const offset = pageSize * (page - 1);
    const limit = pageSize * page;

    await this.login();
    const res = await MFA.Manga.search({ offset: offset, limit: limit }, true);
    const totalResults: number = await MFA.Manga.getTotalSearchResults({ offset: offset, limit: limit });

    const results = await this.mangaToMangaDexTitle(res);

    return new MangaDexSearchResults(results, totalResults);
  }

  async searchTitle(searchTerm: string, page: number, pageSize: number): Promise<MangaDexSearchResults> {
    const offset = pageSize * (page - 1);
    const limit = pageSize * page;

    await this.login();
    const res = await MFA.Manga.search({ title: searchTerm, offset: offset, limit: limit });
    const totalResults: number = await MFA.Manga.getTotalSearchResults({ title: searchTerm });

    const results = await this.mangaToMangaDexTitle(res);
    return new MangaDexSearchResults(results, totalResults);
  }

  async getMangaCovers(): Promise<Array<MangaDexCover>> {
    const limit = 100;

    await this.login();
    const mangas = await MFA.Manga.search({ limit: limit });
    const res = await MFA.Cover.getMangaCovers(...mangas);
    const covers: Array<MangaDexCover> = [];
    const awardWinningTag = await MFA.Manga.getTag("0a39b5a1-b235-4886-a747-1d05d216532d");
    if (awardWinningTag) {
      MFA.Manga.search({ includedTags: [awardWinningTag], limit: limit, order: { followedCount: "desc" } });
      res.forEach((val) => covers.push(new MangaDexCover(val)));
    }
    return covers;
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
