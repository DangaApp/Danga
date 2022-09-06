import Enmap from "enmap";

import LocalManga from "../models/db/LocalManga";

export default class LocalMangaDB {
  private static instance: LocalMangaDB;

  private db: Enmap;

  private constructor() {
    this.db = new Enmap({ name: "localManga" });
  }

  static getInstance() {
    if (!LocalMangaDB.instance) {
      LocalMangaDB.instance = new LocalMangaDB();
    }
    return LocalMangaDB.instance;
  }

  addMangaObj(manga: LocalManga): void {
    this.db.set(this.db.autonum, manga);
  }

  addManga(path: string, title: string, chapters: Array<number>): void {
    this.db.set(this.db.autonum, new LocalManga(path, title, chapters));
  }

  getKeyByTitle(title: string): number | undefined {
    let key = this.db.findKey((val) => val.title == title);
    if (typeof key == "number") {
      return key;
    }
  }

  updateKeyObj(key: number, manga: LocalManga): void {
    this.db.update(key, manga);
  }

  updateKey(key: number, path: string, title: string, chapters: Array<number>): void {
    let localManga = new LocalManga(path, title, chapters);
    this.db.update(key, localManga);
  }

  deleteKey(key: number): void {
    this.db.delete(key);
  }

  deleteAll(): void {
    this.db.clear();
  }

  getMangaByTitle(title: string): LocalManga {
    let key = this.getKeyByTitle(title);
    if (key) {
      return this.db.get(key);
    }
    throw new Error("No key with that title found!");
  }

  getMangaByKey(key: number): LocalManga {
    if (this.db.has(key)) {
      return this.db.get(key);
    }
    throw new Error("No entry with that key found!");
  }
}
