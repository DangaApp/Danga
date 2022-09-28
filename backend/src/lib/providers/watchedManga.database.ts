import Database from "../providers/database";

import WatchedManga from "../models/db/WatchedManga";
import { EntryMissingException } from "../exceptions/DBExceptions";
import { IUpdateWatchedManga } from "../interfaces/db/watchedManga";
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

  addManga(title: string, id: string, source: string, chapters: Array<number>): void {
    this.db.set(this.db.autonum, new WatchedManga(title, id, source, chapters));
  }

  getKeyByTitle(title: string): number | undefined {
    let key = this.db.findKey((val) => val.title == title);
    if (typeof key == "number") {
      return key;
    }
  }

  getKeyById(id: string): number | undefined {
    let key = this.db.findKey((val) => val.id == id);
    if (typeof key == "number") {
      return key;
    }
  }

  getMangaById(id: string): WatchedManga {
    let manga = this.db.find((val) => val.id == id);
    if (manga) {
      return manga;
    }
    throw new EntryMissingException("watchedManga", "id", id);
  }

  getMangaByTitle(title: string): WatchedManga {
    let manga = this.db.find((val) => val.title == title);
    if (manga) {
      return manga;
    }
    throw new EntryMissingException("watchedManga", "title", title);
  }

  getMangasBySource(source: string): Array<WatchedManga> {
    return this.db.findAll("source", source);
  }

  deleteMangaByTitle(title: string): boolean {
    let key = this.getKeyByTitle(title);
    if (key) {
      this.db.delete(key);
      return true;
    }
    return false;
  }

  deleteMangaById(id: string): boolean {
    let key = this.getKeyById(id);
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

  getAllManga(): Array<any> {
    return this.getAllValuesExceptSchema();
  }
}
