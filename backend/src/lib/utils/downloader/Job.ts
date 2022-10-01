import { ClientRequest } from "http";
import fs from "fs";
import https from "https";
import path from "path";

import Time from "../Time";
import { IJobState, IJobInfo } from "../../interfaces/downloader";
import { Logger } from "../Logger";

export default class Job {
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

  constructor(name: string, url: string, downloadDestination: string) {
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
          Logger.debug(`Downloading ${this.url}`, "DownloadJob");
          const filePath = fs.createWriteStream(path.resolve(this.downloadDestination, `${this.name}.png`));
          res.pipe(filePath);
          filePath.on("finish", () => {
            this.setComplete();
            filePath.close();
            Logger.info(`Download Completed for ${this.url}`, "DownloadJob");
            resolve(this.getState());
          });

          filePath.on("error", (err: Error) => {
            this.setError(err.message);
            Logger.error(`Error downloading ${this.url}: ${err}`, "DownloadJob");
            reject(this.getState());
          });
        });
      } else {
        reject(this.getState());
      }
    });
  }

  stop() {
    if (this.activeDownload && this.downloadObj) {
      this.activeDownload = false;
      this.downloadObj.end();
    }
    Logger.info(`Download Stopped for ${this.url}`, "DownloadJob");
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

  isComplete(): boolean {
    return this.completed;
  }

  getState(): IJobState {
    let state: IJobState = { completed: this.completed, errored: this.errored, activeDownload: this.activeDownload };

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
