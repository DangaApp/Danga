import Database from "./database";
import { PageQueue } from "../utils/downloader/PageQueue";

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

  addQueue(name: string, queue: PageQueue): void {
    this.db.set(name, queue);
  }

  removeQueue(name: string): void {
    this.db.delete(name);
  }

  hasQueue(name: string): boolean {
    return this.db.has(name);
  }

  getQueueByName(name: string): PageQueue {
    return this.db.get(name);
  }
}
