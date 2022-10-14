import MFA from "mangadex-full-api";
import SettingsDB from "../../providers/settings.database";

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

    console.log(`Offset: ${offset}  Limit: ${limit}`);

    await this.login();
    let mangas = await MFA.Manga.search({ offset: offset, limit: limit }, true);
    let first = mangas[0];
    return mangas;
  }
}
