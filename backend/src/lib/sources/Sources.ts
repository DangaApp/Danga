import path from "path";

import { Source } from "./Source";
import { MangaLife } from "./MangaLife";

import Title from "../models/mangas/Title";
import Manga from "../models/mangas/Manga";
import Chapter from "../models/mangas/Chapter";
import Page from "../models/mangas/Page";

import { Logger } from "../utils/Logger";
import Files from "../utils/Files";
import DownloadManager from "../utils/downloader/DownloadManager";

import SettingsDB from "../providers/settings.database";
import { retrieveAndReplaceDir, retrieveAndReplaceFile } from "../utils/namingFormat/namingFormat";

import { IPageQueueState } from "../interfaces/downloader";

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

  static async getAllTitles(forceDownload = false): Promise<Array<Title>> {
    const sourceNames = this.getSourceNames();
    let titles: Array<Title> = [];
    for (let i = 0; i < sourceNames.length; i++) {
      const sourceTitles = await this.getTitles(sourceNames[i], forceDownload);
      if (sourceTitles) {
        titles = titles.concat(sourceTitles);
        titles = this.removeDuplicateTitles(titles);
      }
    }
    return titles;
  }

  static getTitles(sourceName: string, forceDownload = false): Promise<Array<Title>> | undefined {
    const source = this.getSourceByName(sourceName);
    if (source) {
      return source.fetchTitlesWithCache(forceDownload);
    } else {
      return undefined;
    }
  }

  static async getIdFromTitle(title: string): Promise<{ id: string; sources: Array<string> } | undefined> {
    title = this.sanitizeName(title);

    const titles = await this.getAllTitles();
    const found = titles.find((ti) => {
      const t = this.sanitizeName(ti.title);
      return t == title;
    });
    if (found) {
      return { id: found.id, sources: found.sources };
    }
    return undefined;
  }

  private static sanitizeName(name: string): string {
    name = name.toLowerCase();

    // Remove bad characters
    name = name.replace(/[#_\-\.\(\)]/g, "");

    // Replace $ with s
    name = name.replace(/\$/g, "s");
    return name;
  }

  static getManga(sourceName: string, mangaId: string): Promise<Manga> | undefined {
    const source = this.getSourceByName(sourceName);
    if (source) {
      return source.fetchManga(mangaId);
    } else {
      return undefined;
    }
  }

  static getChapters(sourceName: string, mangaId: string): Promise<Array<Chapter>> | undefined {
    const source = this.getSourceByName(sourceName);
    if (source) {
      return source.fetchChapters(mangaId);
    } else {
      return undefined;
    }
  }

  static getPages(sourceName: string, chapter: Chapter): Promise<Array<Page>> | undefined {
    const source = this.getSourceByName(sourceName);
    if (source) {
      return source.fetchPages(chapter);
    } else {
      return undefined;
    }
  }

  static async downloadChapter(sourceName: string, chapter: Chapter): Promise<IPageQueueState> {
    const pages = await this.getPages(sourceName, chapter);
    const manga = await this.getManga(sourceName, chapter.mangaId);

    const db = SettingsDB.getInstance();
    return new Promise<IPageQueueState>(async (resolve, reject) => {
      if (pages && pages.length > 0 && manga) {
        const downloadManager = DownloadManager.getInstance();

        const baseDownloadPath = process.env.DOWNLOAD_DIR || "/downloads";
        const baseMangaPath = process.env.MANGA_DIR || "/manga";

        const downloadDir = path.resolve(baseDownloadPath, chapter.mangaId, chapter.title);
        const finalArchiveDir = path.resolve(
          baseMangaPath,
          retrieveAndReplaceDir(manga, chapter.title, chapter.number)
        );
        const finalArchiveFileName = retrieveAndReplaceFile(manga, chapter.title, chapter.number);

        const queueName = `${chapter.mangaId} - ${chapter.title}`;
        const pageQueue = downloadManager.addPageQueue(
          queueName,
          finalArchiveDir,
          finalArchiveFileName,
          downloadDir,
          manga,
          chapter
        );
        if (!pageQueue) {
          return reject("Failed to create page queue");
        }

        Logger.debug(`Downloading ${pages.length}`, "Download Chapter");

        for (let i = 0; i < pages.length; i++) {
          const page = pages[i];
          Logger.debug(`Adding job for page ${page.pageNumber} to queue ${queueName}`, "Download Chapter");
          pageQueue.addJob(page.pageNumber.toString(), page.url);
        }
        pageQueue.setReady();

        const state = pageQueue.getState();

        resolve(state);
      }
      return reject("No pages to download");
    });
  }

  private static removeDuplicateTitles(titles: Array<Title>): Array<Title> {
    const unique: Array<Title> = [];
    titles.forEach((element) => {
      const index = unique.findIndex((ele) => ele.title == element.title);
      if (index == -1) {
        // Not a duplicate
        unique.push(element);
      } else {
        // We can assume that an incoming title would only have one source
        if (!unique[index].sources.includes(element.sources[0])) {
          unique[index].sources.push(element.sources[0]);
        }
      }
    });

    return unique;
  }
}
