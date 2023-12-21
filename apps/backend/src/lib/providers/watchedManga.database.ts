import Database from "../providers/database";

import WatchedManga from "../models/db/WatchedManga";
import { IWhatToWatch } from "../interfaces/db/watchedManga";
import Time from "../utils/Time";

export default class WatchedMangaDB extends Database {
  private static instance: WatchedMangaDB;

  private constructor() {
    const convertToNewSchema = () => {};
    super("watchedManga", 1, convertToNewSchema);
  }

  static getInstance(): WatchedMangaDB {
    if (!WatchedMangaDB.instance) {
      WatchedMangaDB.instance = new WatchedMangaDB();
    }
    return WatchedMangaDB.instance;
  }

  addManga(id: string, whatToWatch: IWhatToWatch): void {
    if (!this.db.has(id)) {
      this.db.set(id, new WatchedManga(id, whatToWatch));
    } else {
      this.updateManga(id, whatToWatch);
    }
  }

  deleteManga(id: string): boolean {
    if (this.db.has(id)) {
      this.db.delete(id);
      return true;
    }
    return false;
  }

  updateManga(id: string, newWhatToWatch: IWhatToWatch): boolean {
    if (this.db.has(id)) {
      this.db.update(id, { whatToWatch: newWhatToWatch, updateDate: Time.getCurrentTime().getTime() });
      return true;
    }
    return false;
  }

  getManga(id: string): WatchedManga | undefined {
    if (this.db.has(id)) {
      return this.db.get(id);
    }
    return undefined;
  }

  getAllManga(): Array<WatchedManga> {
    return this.getAllValuesExceptSchema();
  }
}
