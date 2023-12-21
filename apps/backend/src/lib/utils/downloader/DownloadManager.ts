import _ from "lodash";

import PageQueue from "./PageQueue";
import Sleep from "../Sleep";
import DownloadsDB from "../../providers/downloads.database";
import Chapter from "../../models/mangas/Chapter";
import { MangaDexTitle } from "../../models/mangas/MangaDex";

export default class DownloadManager {
  private static instance: DownloadManager;

  private pageQueues: Array<PageQueue>;
  private currentPageQueue: PageQueue | undefined;
  private activeDownload: boolean;

  private constructor() {
    this.pageQueues = [];
    this.activeDownload = false;

    this.loadQueuesFromDB();
  }

  static getInstance(): DownloadManager {
    if (!DownloadManager.instance) {
      DownloadManager.instance = new DownloadManager();
    }
    return DownloadManager.instance;
  }

  // TODO: Implement
  loadQueuesFromDB() {
    // Read in the queues that are stored in the database
  }

  addPageQueue(
    name: string,
    archiveDir: string,
    archiveName: string,
    downloadDir: string,
    manga: MangaDexTitle,
    chapter: Chapter
  ): PageQueue | undefined {
    if (this.hasPageQueueWithName(name)) {
      return undefined;
    }
    const pageQueue = new PageQueue(name, archiveDir, archiveName, downloadDir, manga, chapter);
    this.pageQueues.push(pageQueue);
    const db = DownloadsDB.getInstance();
    db.addQueue(pageQueue.getInfo());
    return pageQueue;
  }

  removePageQueue(name: string): boolean {
    const index = this.getIndexOfPageQueueWithName(name);
    if (index != -1) {
      const db = DownloadsDB.getInstance();
      db.removeQueue(this.pageQueues[index].name);
      this.pageQueues = _.pullAt(this.pageQueues, index);
      return true;
    }
    return false;
  }

  getPageQueueFromName(name: string): PageQueue | undefined {
    return this.pageQueues.find((queue) => queue.name == name);
  }

  async startDownload() {
    this.activeDownload = true;
    while (this.activeDownload) {
      for (let i = 0; i < this.pageQueues.length; i++) {
        this.currentPageQueue = this.pageQueues[i];
        if (this.currentPageQueue.isReady() && !this.currentPageQueue.allComplete()) {
          await this.currentPageQueue.start();
        }
      }
      await Sleep.sleepSec(1);
    }
  }

  stopDownload() {
    this.currentPageQueue?.stop();
    this.activeDownload = false;
  }

  private getIndexOfPageQueueWithName(name: string): number {
    return this.pageQueues.findIndex((queue) => queue.name == name);
  }

  private hasPageQueueWithName(name: string): boolean {
    return this.getIndexOfPageQueueWithName(name) != -1;
  }
}
