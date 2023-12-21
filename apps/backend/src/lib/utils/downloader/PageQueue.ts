import Job from "./Job";
import Stumper from "stumper";
import Sleep from "../Sleep";
import Time from "../Time";
import { IPageQueueState, IJobState, IPageQueueInfo, IJobInfo } from "../../interfaces/downloader";
import Files from "../Files";
import SettingsDB from "../../providers/settings.database";
import DownloadsDB from "../../providers/downloads.database";
import { sendMessageToAll } from "../notifications";
import Chapter from "../../models/mangas/Chapter";
import { MangaDexTitle } from "../../models/mangas/MangaDex";

export default class PageQueue {
  readonly name: string;
  readonly archiveDir: string;
  readonly archiveName: string;
  readonly downloadDir: string;

  readonly manga: MangaDexTitle;
  readonly chapter: Chapter;

  private queue: Array<Job>;
  private currentJob: Job | undefined;
  private activeDownload: boolean;
  private readyToDownload: boolean;

  private createDate: number;

  constructor(
    name: string,
    archiveDir: string,
    archiveName: string,
    downloadDir: string,
    manga: MangaDexTitle,
    chapter: Chapter
  ) {
    this.name = name;
    this.archiveDir = archiveDir;

    const db = SettingsDB.getInstance();
    this.archiveName = `${archiveName}${db.getArchiveFileEndings()}`;

    this.downloadDir = downloadDir;
    Files.createDirectory(this.downloadDir);

    this.queue = [];

    this.activeDownload = false;
    this.readyToDownload = false;
    this.createDate = Time.getCurrentTime().getTime();

    this.manga = manga;
    this.chapter = chapter;
  }

  // This is to be run after all of the jobs are added to the queue
  async start(): Promise<IPageQueueState> {
    const db = DownloadsDB.getInstance();
    this.activeDownload = true;
    db.updateQueue(this.getInfo());
    for (let i = 0; i < this.queue.length && this.activeDownload; i++) {
      this.currentJob = this.queue[i];
      const state = this.currentJob.getState();
      if (!state.completed && !state.errored) {
        this.currentJob.start();
      }
    }

    if (this.activeDownload) {
      await this.waitUntilAllComplete();
      await this.compressDownloads();
      sendMessageToAll(`Downloaded: Chapter ${this.chapter.number} of ${this.manga.title}`);
      this.updateDB();
    }

    return this.getState();
  }

  stop(): IPageQueueState {
    this.activeDownload = false;
    this.updateDB();
    return this.getState();
  }

  addJob(name: string, url: string) {
    const job = new Job(this.name, name, url, this.downloadDir);
    Stumper.debug(`Job added. ${job.toString()}`);
    this.queue.push(job);
  }

  getIndexOfJobWithName(name: string): number {
    return this.queue.findIndex((val) => val.name == name);
  }

  hasJobWithName(name: string): boolean {
    return this.getIndexOfJobWithName(name) != -1;
  }

  getState(): IPageQueueState {
    return {
      queueLength: this.queue.length,
      allComplete: this.allComplete(),
      jobStates: this.getJobStates(),
      activeDownload: this.activeDownload,
    };
  }

  getInfo(): IPageQueueInfo {
    return {
      name: this.name,
      createDate: this.createDate,
      queueLength: this.queue.length,
      allComplete: this.allComplete(),
      activeDownload: this.activeDownload,
      jobInfos: this.getJobInfos(),
    };
  }

  setReady() {
    this.readyToDownload = true;
  }

  isReady(): boolean {
    return this.readyToDownload;
  }

  private getJobStates(): Array<IJobState> {
    const states: Array<IJobState> = [];
    for (let i = 0; i < this.queue.length; i++) {
      states.push(this.queue[i].getState());
    }
    return states;
  }

  private getJobInfos(): Array<IJobInfo> {
    const infos: Array<IJobInfo> = [];
    for (let i = 0; i < this.queue.length; i++) {
      infos.push(this.queue[i].getInfo());
    }
    return infos;
  }

  private waitUntilAllComplete(): Promise<void> {
    return new Promise(async (resolve) => {
      while (!this.allComplete()) {
        await Sleep.sleepMilliSec(500);
      }
      resolve();
    });
  }

  allComplete(): boolean {
    return this.queue.every((job) => job.isComplete());
  }

  // After all of the downloads in the queue are complete run this
  private async compressDownloads(): Promise<void> {
    Files.createDirectory(this.archiveDir);
    await Files.zipDirectory(this.downloadDir, this.archiveDir, this.archiveName);
    Files.deleteDirectory(this.downloadDir, "Cleaning up after download");
  }

  private updateDB() {
    const db = DownloadsDB.getInstance();
    db.updateQueue(this.getInfo());
  }
}
