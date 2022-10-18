import Database from "../providers/database";

import WatchedManga from "../models/db/WatchedManga";
import { IUpdateWatchedManga, IWhatToWatch } from "../interfaces/db/watchedManga";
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

  addMangaObj(manga: WatchedManga): void {
    this.db.set(this.db.autonum, manga);
  }

  addManga(title: string, id: string, sources: Array<string>, whatToWatch: IWhatToWatch): void {
    this.db.set(this.db.autonum, new WatchedManga(title, id, sources, whatToWatch));
  }

  getKeyByTitle(title: string): number | undefined {
    const key = this.db.findKey((val) => val.title == title);
    if (typeof key == "number") {
      return key;
    }
  }

  getKeyById(id: string): number | undefined {
    const key = this.db.findKey((val) => val.id == id);
    if (typeof key == "number") {
      return key;
    }
    return undefined;
  }

  getMangaById(id: string): WatchedManga | undefined {
    const manga = this.db.find((val) => val.id == id);
    if (manga) {
      return manga;
    }
    return undefined;
  }

  getMangaByTitle(title: string): WatchedManga | undefined {
    const manga = this.db.find((val) => val.title == title);
    if (manga) {
      return manga;
    }
    return undefined;
  }

  getMangasBySource(source: string): Array<WatchedManga> {
    return this.db.findAll("source", source);
  }

  deleteMangaByTitle(title: string): boolean {
    const key = this.getKeyByTitle(title);
    if (key) {
      this.db.delete(key);
      return true;
    }
    return false;
  }

  deleteMangaById(id: string): boolean {
    const key = this.getKeyById(id);
    if (key) {
      this.db.delete(key);
      return true;
    }
    return false;
  }

  deleteMangaByKey(key: number): boolean {
    if (this.db.has(key)) {
      this.db.delete(key);
      return true;
    }
    return false;
  }

  updateManga(id: string, newData: IUpdateWatchedManga): boolean {
    const key = this.getKeyById(id);
    if (key) {
      newData.updateDate = Time.getCurrentTime().getTime();
      this.db.update(key, newData);
      return true;
    }
    return false;
  }

  getAllManga(): Array<WatchedManga> {
    return this.getAllValuesExceptSchema();
  }
}
