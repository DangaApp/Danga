import _ from "lodash";

import Task from "../Task";

import WatchedMangaDB from "../../../providers/watchedManga.database";
import LocalMangaDB from "../../../providers/localManga.database";
import { Sources } from "../../../sources/Sources";
import Chapter from "../../../models/mangas/Chapter";

export class SearchWatchedTask extends Task {
  constructor() {
    super("Auto Search Manga", "Searching for new chapters of watched manga", "0 0 */12 * * *");
  }

  async run(): Promise<void> {
    const localDb = LocalMangaDB.getInstance();
    const watchedDb = WatchedMangaDB.getInstance();

    const allWatched = watchedDb.getAllManga();
    let availableChapters: Array<Chapter> = [];

    allWatched.forEach((watched) => {
      const localChapters = localDb.getMangaById(watched.id)?.chapters;

      if (localChapters) {
        watched.sources.forEach(async (source) => {
          const chap = await Sources.getChapters(source, watched.id);
          if (chap) {
            chap.map((c) => {
              c.source = source;
              return c;
            });
            availableChapters = availableChapters.concat(chap);
            availableChapters = _.sortedUniqBy(availableChapters, "number");
          }
        });

        const whatToWatch = watched.whatToWatch;
        let chaptersToDownload: Array<Chapter> = [];
        if (whatToWatch.all) {
          chaptersToDownload = availableChapters.filter((val) => {
            if (!localChapters.includes(val.number)) {
              return val;
            }
          });
        } else if (whatToWatch.allFuture) {
          chaptersToDownload = availableChapters.filter((val) => {
            if (
              whatToWatch.startFromChapter &&
              val.number > whatToWatch.startFromChapter &&
              !localChapters.includes(val.number)
            ) {
              return val;
            }
          });
        } else if (whatToWatch.specificChapters) {
          chaptersToDownload = availableChapters.filter((val) => {
            if (
              whatToWatch.chapters &&
              whatToWatch.chapters.includes(val.number) &&
              !localChapters.includes(val.number)
            ) {
              return val;
            }
          });
        }

        chaptersToDownload.forEach((c) => {
          Sources.downloadChapter(c.source, c);
        });
      }
    });
  }
}
