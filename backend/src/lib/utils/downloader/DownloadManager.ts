import _ from "lodash";

import PageQueue from "./PageQueue";

export default class DownloadManager {
  private static instance: DownloadManager;

  private pageQueues: Array<PageQueue>;

  private constructor() {
    this.pageQueues = [];
  }

  static getInstance(): DownloadManager {
    if (!DownloadManager.instance) {
      DownloadManager.instance = new DownloadManager();
    }
    return DownloadManager.instance;
  }

  addPageQueue(name: string, archiveDir: string, archiveName: string, downloadDir: string): PageQueue {
    return new PageQueue(name, archiveDir, archiveName, downloadDir);
  }

  removePageQueue(name: string): boolean {
    let index = this.getIndexOfPageQueueWithName(name);
    if (index != -1) {
      this.pageQueues = _.pullAt(this.pageQueues, index);
      return true;
    }
    return false;
  }

  getPageQueueFromName(name: string): PageQueue | undefined {
    return this.pageQueues.find((queue) => queue.name == name);
  }

  private getIndexOfPageQueueWithName(name: string): number {
    return this.pageQueues.findIndex((queue) => queue.name == name);
  }

  private hasPageQueueWithName(name: string): boolean {
    return this.getIndexOfPageQueueWithName(name) != -1;
  }
}
