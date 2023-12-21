import { ClientRequest } from "http";
import fs from "fs";
import https from "https";
import path from "path";

import Time from "../Time";
import { IJobState, IJobInfo } from "../../interfaces/downloader";
import Stumper from "stumper";
import DownloadsDB from "../../providers/downloads.database";

export default class Job {
  readonly pageQueueName: string;

  readonly name: string;
  readonly url: string;
  readonly downloadDestination: string;

  private completed: boolean;
  private completedAt: number | undefined;
  private errored: boolean;
  private erroredAt: number | undefined;
  private errorReason: string | undefined;

  private activeDownload: boolean;
  private downloadObj: ClientRequest | undefined;

  constructor(pageQueueName: string, name: string, url: string, downloadDestination: string) {
    this.pageQueueName = pageQueueName;
    this.name = name;
    this.url = url;
    this.downloadDestination = downloadDestination;

    this.completed = false;
    this.errored = false;

    this.activeDownload = false;
  }

  start() {
    return new Promise<IJobState>((resolve, reject) => {
      if (!this.activeDownload && !this.completed && !this.errored) {
        this.downloadObj = https.get(this.url, (res) => {
          Stumper.debug(`Downloading ${this.url}`, "DownloadJob");
          const filePath = fs.createWriteStream(path.resolve(this.downloadDestination, `${this.name}.png`));
          res.pipe(filePath);
          filePath.on("finish", () => {
            this.setComplete();
            filePath.close();
            Stumper.info(`Download Completed for ${this.url}`, "DownloadJob");
            this.updateDB();
            resolve(this.getState());
          });

          filePath.on("error", (err: Error) => {
            this.setError(err.message);
            Stumper.error(`Error downloading ${this.url}: ${err}`, "DownloadJob");
            this.updateDB();
            reject(this.getState());
          });
        });
      } else {
        this.updateDB();
        reject(this.getState());
      }
    });
  }

  stop() {
    if (this.activeDownload && this.downloadObj) {
      this.activeDownload = false;
      this.updateDB();
      this.downloadObj.end();
    }
    Stumper.info(`Download Stopped for ${this.url}`, "DownloadJob");
  }

  private setError(reason: string) {
    this.errored = true;
    this.erroredAt = Time.getCurrentTime().getTime();
    this.errorReason = reason;
  }

  private setComplete() {
    this.completed = true;
    this.completedAt = Time.getCurrentTime().getTime();
  }

  private updateDB() {
    const db = DownloadsDB.getInstance();
    db.updateJob(this.pageQueueName, this.getInfo());
  }

  isComplete(): boolean {
    return this.completed;
  }

  getState(): IJobState {
    const state: IJobState = { completed: this.completed, errored: this.errored, activeDownload: this.activeDownload };

    if (this.completed) {
      state.completedAt = this.completedAt;
    }

    if (this.errored) {
      state.erroredAt = this.erroredAt;
      state.errorReason = this.errorReason;
    }
    return state;
  }

  getInfo(): IJobInfo {
    return {
      name: this.name,
      url: this.url,
      downloadDir: this.downloadDestination,
      state: this.getState(),
    };
  }

  toString() {
    return `Name: ${this.name}  Url: ${this.url}  Dest: ${this.downloadDestination}`;
  }
}
