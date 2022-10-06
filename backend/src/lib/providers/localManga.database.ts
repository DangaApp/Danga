import Database from "../providers/database";

import LocalManga from "../models/db/LocalManga";
import Manga from "../models/mangas/Manga";
import { Logger } from "../utils/Logger";

export default class LocalMangaDB extends Database {
  private static instance: LocalMangaDB;

  private constructor() {
    const convertToNewSchema = () => {};
    super("localManga", 1, convertToNewSchema);
  }

  static getInstance() {
    if (!LocalMangaDB.instance) {
      LocalMangaDB.instance = new LocalMangaDB();
    }
    return LocalMangaDB.instance;
  }

  addManga(dirPath: string, manga: Manga, sources: Array<string>, chapters: Array<number>): boolean {
    if (!this.db.has(manga.id)) {
      this.db.set(manga.id, new LocalManga(dirPath, manga, sources, chapters));
      return true;
    }
    return false;
  }

  deleteManga(id: string): boolean {
    if (this.db.has(id)) {
      this.db.delete(id);
      return true;
    }
    return false;
  }

  addChapter(id: string, chapter: number): boolean {
    if (this.db.has(id)) {
      let localManga: LocalManga = this.db.get(id);
      if (!localManga.chapters.includes(chapter)) {
        localManga.chapters.push(chapter);
        this.db.set(id, localManga);
        return true;
      }
    }
    return false;
  }

  hasManga(id: string): boolean {
    return this.db.has(id);
  }

  getMangaById(id: string): LocalManga | undefined {
    if (this.hasManga(id)) {
      return this.db.get(id);
    }
    return undefined;
  }

  getAllManga(): Array<LocalManga> {
    return this.getAllValuesExceptSchema();
  }
}
