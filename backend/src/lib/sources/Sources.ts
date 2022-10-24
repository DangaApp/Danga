import path from "path";

import { Source } from "./Source";
import { MangaLife } from "./MangaLife";

import Title from "../models/mangas/Title";
import Chapter from "../models/mangas/Chapter";
import Page from "../models/mangas/Page";

import { Logger } from "../utils/Logger";
import DownloadManager from "../utils/downloader/DownloadManager";

import { retrieveAndReplaceDir, retrieveAndReplaceFile } from "../utils/namingFormat/namingFormat";

import { IPageQueueState } from "../interfaces/downloader";

import { sanitizeName } from "../utils/allMangaDB/util";

import { MangaDexTitle } from "../models/mangas/MangaDex";
import { MangaIndex } from "../utils/allMangaDB/mangadex";

export abstract class Sources {
  private static sources: Array<Source> = [new MangaLife()];

  /**
   * Gets the list of available Manga sources
   * @returns List of sources
   */
  static get Sources(): Array<Source> {
    return this.sources;
  }

  /**
   * Gets a list of the available sources names and urls
   * @returns A list of the available sources names and urls
   */
  static getSourceNamesAndUrls(): Array<{ name: string; url: string }> {
    return this.sources.map((source) => {
      return { name: source.name, url: source.url };
    });
  }

  /**
   * Gets a list of the available sources names
   * @returns A list of available sources names
   */
  static getSourceNames(): Array<string> {
    return this.sources.map((source) => source.name);
  }

  /**
   * Gets a source by the source's name
   * @param sourceName - The name of the source to get
   * @returns The source that has the specified name
   */
  static getSourceByName(sourceName: string): Source {
    return this.sources[this.getSourceNames().indexOf(sourceName)];
  }

  /**
   * Gets a list of all available manga from all of the available sources
   * @param forceDownload - Whether or not to force download the list of titles rather than using the cache. Defaults to false.
   * @returns A promise of the list of available titles from all sources
   */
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

  /**
   * Gets a list of all available manga from a specific source
   * @param sourceName - The name of the source to get the available titles from
   * @param forceDownload - Whether to force download the list of titles rather than using the cache. Defaults to false.
   * @returns A promise of the list of available titles from the specified source
   */
  private static getTitles(sourceName: string, forceDownload = false): Promise<Array<Title>> | undefined {
    const source = this.getSourceByName(sourceName);
    if (source) {
      return source.fetchTitlesWithCache(forceDownload);
    } else {
      return undefined;
    }
  }

  // static async getMangaDexIdFromTitle(title: string): Promise<{ id: string; sources: Array<ITitleSource> } | undefined> {
  //   title = this.sanitizeName(title);

  //   const titles = await this.getAllTitles();
  //   const found = titles.find((ti) => {
  //     const t = this.sanitizeName(ti.title);
  //     return t == title;
  //   });
  //   if (found) {
  //     return { id: found.id, sources: found.sources };
  //   }
  //   return undefined;
  // }

  /**
   * Gets a Manga title from a MangaDex title
   * @param mangaDex - The MangaDex Title to convert to a Manga title
   * @returns A manga title if match is found otherwise undefined
   */
  private static async mangaDexToTitle(mangaDex: MangaDexTitle): Promise<Title | undefined> {
    const sanitizedName = sanitizeName(mangaDex.title);
    const allTitles = await this.getAllTitles();
    return allTitles.find((t) => t.cleanTitle == sanitizedName);
  }

  /**
   * Gets a list of available chapters for a specified manga
   * @param mangaDexId - The MangaDex id for the manga to get available chapters for
   * @returns A promise for a list of available chapters
   */
  static async getChapters(mangaDexId: string): Promise<Array<Chapter>> {
    const mIndex = new MangaIndex();
    const mangaDexTitle = await mIndex.getMangaFromId(mangaDexId);
    let chapters: Array<Chapter> = [];

    const title = await this.mangaDexToTitle(mangaDexTitle);
    if (title) {
      for (let i = 0; i < title.sources.length; i++) {
        const titleSource = title.sources[i];
        const sourceName = titleSource.sourceName;

        const source = this.getSourceByName(sourceName);
        const sourceChapters = await source.fetchChapters(titleSource.mangaId);

        chapters.push(...sourceChapters);
        chapters = this.removeDuplicateChapters(chapters);
      }
      return chapters;
    }
    return [];
  }

  /**
   * Gets a list of pages for a specified chapter from a specified source
   * @param sourceName - The name of the source to get the pages from
   * @param chapter - The chapter to get the pages for
   * @returns A promise for a list of pages or undefined if the source doesnt exist
   */
  static getPages(sourceName: string, chapter: Chapter): Promise<Array<Page>> | undefined {
    const source = this.getSourceByName(sourceName);
    const chapterSource = chapter.getChapterSourceFromSourceName(sourceName);
    if (source && chapterSource) {
      return source.fetchPages(chapter.title, chapterSource);
    } else {
      return undefined;
    }
  }

  /**
   * Downloads a specific manga chapter
   * @param mangaDexId - The MangaDex id for the manga to download the chapter from
   * @param sourceName - The name of the source to download the chapter from
   * @param chapter - The chapter to download
   * @returns A promise for the state of the download's page queue
   */
  static async downloadChapter(
    mangaDexId: string,
    chapterNum: number,
    sourceName = ""
  ): Promise<IPageQueueState | undefined> {
    const chapters = await this.getChapters(mangaDexId);
    const chapter = chapters.find((c) => c.number == chapterNum);

    if (chapter) {
      let chapterSource = chapter.getChapterSourceFromSourceName(sourceName);
      if (!chapterSource) {
        chapterSource = chapter.sources[0];
      }

      const pages = await this.getPages(chapterSource.sourceName, chapter);
      const manga = await new MangaIndex().getMangaFromId(mangaDexId);
      const mangaSourceId = chapter.getChapterSourceFromSourceName(sourceName)?.mangaId;

      return new Promise<IPageQueueState>(async (resolve, reject) => {
        if (pages && pages.length > 0 && manga && mangaSourceId) {
          const downloadManager = DownloadManager.getInstance();

          const baseDownloadPath = process.env.DOWNLOAD_DIR || "/downloads";
          const baseMangaPath = process.env.MANGA_DIR || "/manga";

          const downloadDir = path.resolve(baseDownloadPath, mangaSourceId, chapter.title);
          const finalArchiveDir = path.resolve(
            baseMangaPath,
            retrieveAndReplaceDir(manga, chapter.title, chapter.number)
          );
          const finalArchiveFileName = retrieveAndReplaceFile(manga, chapter.title, chapter.number);

          const queueName = `${mangaSourceId} - ${chapter.title}`;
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
  }

  /**
   * Removes duplicate titles from a list of titles.
   * Adds the source of the duplicate title to the source list of the title already in the list.
   * @param array - The array of titles to remove the duplicates from
   * @returns The array of de-duplicated titles
   */
  private static removeDuplicateTitles(array: Array<Title>): Array<Title> {
    const unique: Array<Title> = [];
    array.forEach((element) => {
      const index = unique.findIndex((uniqEle) => uniqEle.cleanTitle == element.cleanTitle);
      if (index == -1) {
        // Not a duplicate
        unique.push(element);
      } else {
        // We can assume that an incoming title would only have one source
        if (!unique[index].sources.find((uniqEle) => uniqEle.sourceName == element.sources[0].sourceName)) {
          // The source does not already exist in the titlesources
          unique[index].sources.push(element.sources[0]);
        }
      }
    });

    return unique;
  }

  /**
   * Removes duplicate chapters from a list of chapters.
   * Adds the source of the duplicate chapter to the source list of the chapter already in the list.
   * @param array - The array of chapters to remove the duplicates from
   * @returns The array of de-duplicated chapters
   */
  private static removeDuplicateChapters(array: Array<Chapter>): Array<Chapter> {
    const unique: Array<Chapter> = [];
    array.forEach((element) => {
      const index = unique.findIndex((uniqEle) => uniqEle.number == element.number);
      if (index == -1) {
        // Not a duplicate
        unique.push(element);
      } else {
        // We can assume that an incoming title would only have one source
        if (!unique[index].sources.find((uniqEle) => uniqEle.sourceName == element.sources[0].sourceName)) {
          // The source does not already exist in the chaptersources
          unique[index].sources.push(element.sources[0]);
        }
      }
    });

    return unique;
  }
}
