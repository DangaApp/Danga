import { Source } from "./Source";
import { MangaLife } from "./mangaLife";

import { Title } from "../models/mangas/Title";
import { Manga } from "../models/mangas/Manga";
import { Chapter } from "../models/mangas/Chapter";
import { Page } from "../models/mangas/Page";

import { Logger } from "../utils/logger";
import { Files } from "../utils/Files";

export abstract class Sources {
  private static sources: Array<Source> = [new MangaLife()];

  static get Sources() {
    return this.sources;
  }

  static getSourceNamesAndUrls() {
    return this.sources.map((source) => {
      return { name: source.Name, url: source.Url };
    });
  }

  static getSourceNames() {
    return this.sources.map((source) => source.Name);
  }

  static getSourceByName(name: string): Source {
    return this.sources[this.getSourceNames().indexOf(name)];
  }

  static getTitles(name: string): Promise<Array<Title | undefined>> {
    const source = this.getSourceByName(name);
    if (source) {
      return source.fetchTitles();
    } else {
      throw new Error(`Could not source with ${name}`);
    }
  }

  static getManga(name: string, mangaId: string): Promise<Manga> {
    const source = this.getSourceByName(name);
    if (source) {
      return source.fetchManga(mangaId);
    } else {
      throw new Error(`Could not source with ${name}`);
    }
  }

  static getChapters(name: string, mangaId: string): Promise<Array<Chapter>> {
    const source = this.getSourceByName(name);
    if (source) {
      return source.fetchChapters(mangaId);
    } else {
      throw new Error(`Could not source with ${name}`);
    }
  }

  static getPages(name: string, chapter: Chapter): Promise<Array<Page>> {
    const source = this.getSourceByName(name);
    if (source) {
      return source.fetchPages(chapter);
    } else {
      throw new Error(`Could not source with ${name}`);
    }
  }

  // TODO: Rewrite method
  static async downloadChapter(name: string, chapter: Chapter) {
    const pages = await this.getPages(name, chapter);
    console.log(pages.length);
    const promise = new Promise(async (resolve, reject) => {
      if (pages.length > 0) {
        // TODO: Refactor
        // const archive = archiver("zip", { zlib: { level: 9 } });
        // const downloadDir = "/downloads/";
        // var outPath = `${downloadDir}/${chapter.title}.cbz`;
        // const stream = fs.createWriteStream(outPath);
        // var tmpDirectory = `/downloads/tmp/${chapter.mangaId}/${chapter.title}`;
        // this.createDirectory(tmpDirectory);
        // let queueName = `${chapter.mangaId}-${chapter.title}`;
        // pages.forEach((page) => {
        //   this.downloadManager.addJob(queueName, page.url, `${tmpDirectory}/${page.fileName}`);
        // });
        // while (!this.downloadManager.isComplete(queueName)) {
        //   // Do nothing, still downloading
        //   Logger.log("Downloading...");
        //   await Sleep.sleepSec(1);
        // }
        // // Download is complete
        // this.downloadManager.deleteQueue(queueName);
        // archive
        //   .directory(tmpDirectory, false)
        //   .on("error", (err) => reject(err))
        //   .pipe(stream);
        // stream.on("close", () => resolve(outPath));
        // archive.finalize();
      } else {
        reject("No pages to download");
      }
    });
    return promise;
  }
}
