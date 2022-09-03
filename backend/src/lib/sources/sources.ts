import { Source } from "./Source";
import { MangaLife } from "./mangaLife";

import { Title } from "../models/mangas/Title";
import { Manga } from "../models/mangas/Manga";
import { Chapter } from "../models/mangas/Chapter";
import { Page } from "../models/mangas/Page";

import { Logger } from "../utils/logger";
import { Files } from "../utils/Files";
import { DownloadManager } from "../utils/downloader/DownloadManager";

import path from "path";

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

  static getSourceByName(sourceName: string): Source {
    return this.sources[this.getSourceNames().indexOf(sourceName)];
  }

  static getTitles(sourceName: string): Promise<Array<Title | undefined>> {
    const source = this.getSourceByName(sourceName);
    if (source) {
      return source.fetchTitles();
    } else {
      throw new Error(`Could not find source with name: ${sourceName}`);
    }
  }

  static getManga(sourceName: string, mangaId: string): Promise<Manga> {
    const source = this.getSourceByName(sourceName);
    if (source) {
      return source.fetchManga(mangaId);
    } else {
      throw new Error(`Could not find source with name: ${sourceName}`);
    }
  }

  static getChapters(sourceName: string, mangaId: string): Promise<Array<Chapter>> {
    const source = this.getSourceByName(sourceName);
    if (source) {
      return source.fetchChapters(mangaId);
    } else {
      throw new Error(`Could not find source with name: ${sourceName}`);
    }
  }

  static getPages(sourceName: string, chapter: Chapter): Promise<Array<Page>> {
    const source = this.getSourceByName(sourceName);
    if (source) {
      return source.fetchPages(chapter);
    } else {
      throw new Error(`Could not find source with name: ${sourceName}`);
    }
  }

  // TODO: Rewrite method
  // static async downloadChapter(name: string, chapter: Chapter) {
  //   const pages = await this.getPages(name, chapter);
  //   console.log(pages.length);
  //   const promise = new Promise(async (resolve, reject) => {
  //     if (pages.length > 0) {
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
  //     } else {
  //       reject("No pages to download");
  //     }
  //   });
  //   return promise;
  // }

  static async downloadChapter(sourceName: string, chapter: Chapter): Promise<void> {
    const pages = await this.getPages(sourceName, chapter);
    const manga = await this.getManga(sourceName, chapter.mangaId);
    return new Promise<void>(async (resolve, reject) => {
      if (pages.length > 0) {
        const downloadManager = DownloadManager.getInstance();

        const baseDownloadPath = process.env.DOWNLOAD_DIR || "/downloads";
        const baseMangaPath = process.env.MANGA_DIR || "/manga";

        const downloadDir = path.resolve(baseDownloadPath, "tmp", chapter.mangaId, chapter.title);
        const finalArchiveDir = path.resolve(baseMangaPath, manga.title);
        const archiveName = `${chapter.title}.cbz`;
        Files.createDirectory(downloadDir);

        const queueName = `${chapter.mangaId} - ${chapter.title}`;
        const queue = downloadManager.createQueue(queueName);

        for (let i = 0; i < pages.length; i++) {
          let page = pages[i];
          downloadManager.addJob(queueName, page.pageNumber.toString(), page.url, downloadDir);
        }

        await queue.waitUtilAllComplete();

        downloadManager.deleteQueue(queueName);
        Files.createDirectory(finalArchiveDir);
        await Files.zipDirectory(downloadDir, finalArchiveDir, archiveName);

        Files.deleteDirectory(downloadDir.split("/").slice(0, -1).join("/"), "Cleaning up after download");
      }
    });
  }
}
