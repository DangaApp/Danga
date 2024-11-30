import MFA from "mangadex-full-api";
import { getSetting } from "../../database/Settings.database";
import { MissingMangadexCreds } from "../../exceptions/MissingMangadexCreds.exception";
import { logger } from "../logger";

export class Mangadex {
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

  public static async getChapterAndVolumeInfo(mangaId: string): Promise<{ chapters: Set<number>; volumes: Set<number> }> {
    await Mangadex.login();

    const mangaFeed = await Mangadex.getMangaFeed(mangaId);

    const chapters: Set<number> = new Set();
    const volumes: Set<number> = new Set();

    for (const chapter of mangaFeed) {
      if (chapter.chapter !== null) {
        chapters.add(parseInt(chapter.chapter));
      }

      if (chapter.volume !== null) {
        volumes.add(parseInt(chapter.volume));
      }
    }

    return { chapters, volumes };
  }

  public static async getMangaFeed(mangaId: string): Promise<MFA.Chapter[]> {
    const mangaFeed: MFA.Chapter[] = [];

    const limit = 100;
    let offset = 0;

    let feed: MFA.Chapter[] = [];
    do {
      feed = await MFA.Manga.getFeed(mangaId, {
        translatedLanguage: ["en"],
        limit: limit,
        offset: offset,
        order: {
          volume: "asc",
          chapter: "asc",
        },
      });
      if (feed.length > 0) {
        mangaFeed.push(...feed);
      }
      offset += limit;
    } while (feed !== null && feed.length > 0);

    return mangaFeed;
  }

  public static async getChapter(chapterId: string): Promise<MFA.Chapter> {
    return await MFA.Chapter.get(chapterId, ["manga"]);
  }
}
