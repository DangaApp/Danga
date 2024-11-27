import MFA from "mangadex-full-api";
import { getSetting } from "../../providers/Settings.database";
import { MissingMangadexCreds } from "../../exceptions/MissingMangadexCreds.exception";

export class MangaDex {
  public async login() {
    const username = await getSetting("mangadexUsername");
    const password = await getSetting("mangadexPassword");

    if (!username || !password) {
      throw new MissingMangadexCreds();
    }
  }
}
