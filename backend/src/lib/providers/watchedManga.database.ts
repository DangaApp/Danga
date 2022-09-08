import Enmap from "enmap";

import WatchedManga from "../models/db/WatchedManga";
import { EntryMissingException } from "../exceptions/DBExceptions";

export default class WatchedMangaDB {
  private static instance: WatchedMangaDB;

  private db: Enmap;

  private constructor() {
    this.db = new Enmap({ name: "watchedManga" });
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

  addManga(title: string, id: string, source: string): void {
    let createDate = new Date().getTime();
    this.db.set(this.db.autonum, new WatchedManga(title, id, source, createDate));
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

  deleteMangaByTitle(title: string): void {
    let key = this.getKeyByTitle(title);
    if (key) {
      this.db.delete(key);
    }
  }

  deleteMangaById(id: string): void {
    let key = this.getKeyById(id);
    if (key) {
      this.db.delete(key);
    }
  }

  deleteMangaByKey(key: number): void {
    this.db.delete(key);
  }
}
