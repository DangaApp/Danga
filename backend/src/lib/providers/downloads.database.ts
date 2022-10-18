import Database from "./database";
import PageQueue from "../utils/downloader/PageQueue";
import { IPageQueueInfo, IJobInfo } from "../interfaces/downloader";

export default class DownloadsDB extends Database {
  private static instance: DownloadsDB;

  private constructor() {
    const convertToNewSchema = () => {};
    super("downloads", 1, convertToNewSchema);
  }

  static getInstance(): DownloadsDB {
    if (!DownloadsDB.instance) {
      DownloadsDB.instance = new DownloadsDB();
    }
    return DownloadsDB.instance;
  }

  addQueue(queue: IPageQueueInfo): void {
    this.db.set(queue.name, queue);
  }

  updateQueue(queue: IPageQueueInfo): boolean {
    if (this.hasQueue(queue.name)) {
      this.db.update(queue.name, queue);
      return true;
    }
    return false;
  }

  removeQueue(name: string): void {
    this.db.delete(name);
  }

  hasQueue(name: string): boolean {
    return this.db.has(name);
  }

  getQueueByName(name: string): IPageQueueInfo {
    return this.db.get(name);
  }

  getAllQueues(): Array<IPageQueueInfo> {
    return this.getAllValuesExceptSchema();
  }

  updateJob(queueName: string, info: IJobInfo) {
    const queue: IPageQueueInfo = this.db.get(queueName);
    const infos = queue.jobInfos;
    const index = infos.findIndex((val) => val.name == info.name);
    infos[index] = info;
    this.db.update(queueName, queue);
  }
}
