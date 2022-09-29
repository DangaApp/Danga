import { PageQueue } from "./PageQueue";
import { DownloadJob } from "./DownloadJob";
import { DownloadError } from "./DownloadError";
import { Logger } from "../Logger";
import { QueueCreationException, NoQueueFoundException } from "../../exceptions/GeneralExceptions";

export class DownloadManager {
  private static instance: DownloadManager;

  private queues: Array<PageQueue> = [];
  private errors: Array<DownloadError> = [];

  private downloadActive = false;

  private constructor() {}

  static getInstance(): DownloadManager {
    if (!DownloadManager.instance) {
      DownloadManager.instance = new DownloadManager();
    }

    return DownloadManager.instance;
  }

  startDownload(): void {
    this.downloadActive = true;
    this.download();
  }

  stopDownload(): void {}

  isDownloading(): boolean {
    return this.downloadActive;
  }

  get Queues() {
    return this.queues;
  }

  get Errors() {
    return this.errors;
  }

  createQueue(name: string): PageQueue {
    // Check if the name already exists
    let filtered = this.queues.filter((value) => value.Name == name);
    if (filtered.length == 0) {
      let newQueue = new PageQueue(name);
      this.queues.push(newQueue);
      return newQueue;
    }
    throw new QueueCreationException(name);
  }

  deleteQueue(name: string): boolean {
    let newQueues = this.queues.filter((value) => value.Name != name);
    if (newQueues == this.queues) {
      return false;
    }
    this.queues = newQueues;
    return true;
  }

  getQueue(name: string): PageQueue {
    let filtered = this.queues.filter((value) => value.Name == name);
    if (filtered.length == 1) {
      return filtered[0];
    }
    throw new NoQueueFoundException("name", name);
  }

  clearQueue(name: string): void {
    let queue = this.getQueue(name);
    queue?.clear();
  }

  addJob(queueName: string, jobName: string, url: string, downloadDestination: string): void {
    let queue = this.getQueue(queueName);
    if (queue == null) {
      queue = this.createQueue(queueName);
    }

    queue.add(jobName, url, downloadDestination);

    if (!this.downloadActive) {
      this.startDownload();
    }
  }

  removeJob(queueName: string, jobName: string): void {
    let queue = this.getQueue(queueName);
    queue.removeByName(jobName);
  }

  isPageQueueComplete(queueName: string): boolean {
    let queue = this.getQueue(queueName);
    return queue?.allComplete();
  }

  private async download(): Promise<void> {
    // Loop through all of the queues
    for (let i = 0; i < this.queues.length; i++) {
      let queue: Array<DownloadJob> = this.queues[i].Queue;
      let queueName: string = this.queues[i].Name;
      for (let j = 0; j < queue.length && this.downloadActive; j++) {
        if (queue[i].isComplete()) {
          continue;
        }
        try {
          await queue[i].start();
        } catch (error) {
          if (error instanceof DownloadError) {
            error.Name = queueName;
            this.errors.push(error);
          }
          Logger.error(error, "DownloadManager");
        }
        // this.queues[i].removeFirst();
      }
    }

    this.downloadActive = false;
  }
}
