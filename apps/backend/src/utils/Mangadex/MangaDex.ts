import MFA from "mangadex-full-api";
import { getSetting } from "../../providers/Settings.database";
import { MissingMangadexCreds } from "../../exceptions/MissingMangadexCreds.exception";

export class MangaDex {
  public static async login(): Promise<MFA.PersonalAuthClient> {
    const clientId = await getSetting("mangadexClientId");
    const clientSecret = await getSetting("mangadexClientSecret");
    const username = await getSetting("mangadexUsername");
    const password = await getSetting("mangadexPassword");

    if (!clientId || !clientSecret || !username || !password) {
      throw new MissingMangadexCreds();
    }

    return await MFA.loginPersonal({ clientId, clientSecret, username, password });
  }
}
