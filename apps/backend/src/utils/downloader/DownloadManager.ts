import { DownloadState, IDownload } from "../../database/schema/downloads";
import { ISourcePage } from "../../sources/Source";
import { Queue } from "../Queue";
import * as db from "../../database/Downloads.database";
import { DownloadJob } from "./DownloadJob";

export class DownloadManager {
  private static instance: DownloadManager;

  private queue: Queue<IQueueDownload>;
  private active: IQueueDownload[];

  private constructor() {
    this.queue = new Queue();
    this.active = [];
  }

  public static getInstance(): DownloadManager {
    if (!DownloadManager.instance) {
      DownloadManager.instance = new DownloadManager();
    }
    return DownloadManager.instance;
  }

  public async addDownload(page: ISourcePage): Promise<void> {
    const downloadId = await db.addDownload(page);
    const job = new DownloadJob(downloadId);
    const download: IQueueDownload = {
      id: downloadId,
      mangaId: page.mangadexId,
      sourceMangaId: page.sourceId,
      source: page.source,
      chapterNumber: page.chapterNumber,
      volumeNumber: page.volumeNumber,
      state: "queued",
      job: job,
    };

    this.queue.enqueue(download);
  }

  public async checkDownloads(): Promise<void> {}
}

interface IQueueDownload {
  id: number;
  mangaId: string;
  sourceMangaId: string;
  source: string;
  chapterNumber: number;
  volumeNumber: number;
  state: DownloadState;
  job: DownloadJob | null;
}
