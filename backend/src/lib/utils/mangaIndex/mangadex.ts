import MFA from "mangadex-full-api";
import SettingsDB from "../../providers/settings.database";
import { MangaDexTitle } from "../../models/mangas/MangaDex";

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

  async getTitleList(page: number, pageSize: number) {
    const offset = pageSize * (page - 1);
    const limit = pageSize * page;

    await this.login();
    let res = await MFA.Manga.search({ offset: offset, limit: limit }, true);
    let mangas: Array<MangaDexTitle> = [];
    for (let i = 0; i < res.length; i++) {
      let m = new MangaDexTitle(res[i]);
      await m.waitUnitReady();
      mangas.push(m);
    }
    return mangas;
  }
}
