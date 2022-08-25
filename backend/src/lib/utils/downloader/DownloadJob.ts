import { ClientRequest } from "http";
import https from "https";
import fs from "fs";

import { Logger } from "../logger";
import { DownloadError } from "./DownloadError";
import { Time } from "../time";

export class DownloadJob {
  complete: boolean = false;
  download: ClientRequest = new ClientRequest("");

  constructor(private name: string, private url: string, private downloadDestination: string) {}

  async start(): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      this.download = https.get(this.url, (res) => {
        const filePath = fs.createWriteStream(this.downloadDestination);
        res.pipe(filePath);
        filePath.on("finish", () => {
          this.complete = true;
          filePath.close();
          Logger.info(`Download Completed for ${this.url}`, "DownloadJob");
          resolve(true);
        });

        filePath.on("error", (err: Error) => {
          Logger.error(`Error downloading ${this.url}: ${err}`, "DownloadJob");
          reject(new DownloadError(this.url, err.name, err.message, Time.getCurrentTime().getTime()));
        });
      });
    });
  }

  stop(): void {
    this.download.end();
    Logger.info(`Download Stopped for ${this.url}`, "DownloadJob");
  }

  isComplete(): boolean {
    return this.complete;
  }

  get Url() {
    return this.url;
  }

  get DownloadDestination() {
    return this.downloadDestination;
  }

  get Name() {
    return this.name;
  }
}
