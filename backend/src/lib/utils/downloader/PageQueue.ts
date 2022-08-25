import { DownloadJob } from "./DownloadJob";

export class PageQueue {
  private queue: Array<DownloadJob> = [];

  constructor(private name: string) {}

  add(name: string, url: string, downloadPath: string): void {
    this.queue.push(new DownloadJob(name, url, downloadPath));
  }

  removeFirst(): void {
    this.queue.shift();
  }

  removeByName(name: string): void {
    let index = this.queue.findIndex((x) => x.Name === name);
    if (index > -1) {
      this.queue.splice(index, 1);
    }
  }

  clear(): void {
    this.queue = [];
  }

  allComplete(): boolean {
    return this.queue.every((val) => val.complete == true);
  }

  get Queue() {
    return this.queue;
  }

  get Name() {
    return this.name;
  }
}
