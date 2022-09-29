import _ from "lodash";
import path from "path";

import Job from "./Job";
import { Logger } from "../Logger";
import Sleep from "../Sleep";
import { IPageQueueState, IJobState } from "../../interfaces/downloader";
import Files from "../Files";
import { retrieveAndReplaceFile } from "../namingFormat/namingFormat";
import SettingsDB from "../../providers/settings.database";

export default class PageQueue {
  readonly name: string;
  readonly archiveDir: string;
  readonly archiveName: string;
  readonly downloadDir: string;

  private queue: Array<Job>;
  private currentJob: Job | undefined;
  private activeDownload: boolean;

  constructor(name: string, archiveDir: string, archiveName: string, downloadDir: string) {
    this.name = name;
    this.archiveDir = archiveDir;

    const db = SettingsDB.getInstance();
    this.archiveName = `${archiveName}${db.getArchiveFileEndings()}`;

    this.downloadDir = downloadDir;
    Files.createDirectory(this.downloadDir);

    this.queue = [];

    this.activeDownload = false;
  }

  // This is to be run after all of the jobs are added to the queue
  async start(): Promise<IPageQueueState> {
    for (let i = 0; i < this.queue.length && this.activeDownload; i++) {
      this.currentJob = this.queue[i];
      let state = this.currentJob.getState();
      if (!state.completed && !state.errored) {
        this.currentJob.start();
      }
    }

    if (this.activeDownload) {
      await this.waitUntilAllComplete();
      await this.compressDownloads();
    }

    return this.getState();
  }

  stop(): IPageQueueState {
    this.activeDownload = false;
    return this.getState();
  }

  addJob(name: string, url: string) {
    let job = new Job(name, url, this.downloadDir);
    Logger.debug(`Job added. ${job.toString()}`);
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

  private getJobStates(): Array<IJobState> {
    let states: Array<IJobState> = [];
    for (let i = 0; i < this.queue.length; i++) {
      states.push(this.queue[i].getState());
    }
    return states;
  }

  private waitUntilAllComplete(): Promise<void> {
    return new Promise(async (resolve, reject) => {
      while (!this.allComplete()) {
        await Sleep.sleepMilliSec(500);
      }
      resolve();
    });
  }

  private allComplete(): boolean {
    return this.queue.every((job) => job.isComplete());
  }

  // After all of the downloads in the queue are complete run this
  private async compressDownloads(): Promise<void> {
    Files.createDirectory(this.archiveDir);
    await Files.zipDirectory(this.downloadDir, this.archiveDir, this.archiveName);
    Files.deleteDirectory(this.downloadDir, "Cleaning up after download");
  }
}
