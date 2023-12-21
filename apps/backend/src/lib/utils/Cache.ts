import MangaRequestCache from "../models/MangaRequestCache";
import Stumper from "stumper";
import IMangaCache from "../interfaces/cache/mangaCache";
import { MangaDexTitle } from "../models/mangas/MangaDex";
import Time from "./Time";
import IMangaPageCache from "../interfaces/cache/mangaPageCache";

export default class Cache {
  private static instance: Cache;

  private mangaRequestCaches: Array<MangaRequestCache>;
  private mangaCache: Array<IMangaCache>;

  // Values are in seconds
  private readonly MAX_MANGA_CACHE_LIFE = 14400; // 4 hours
  private readonly MAX_REQUEST_CACHE_LIFE = 28800; // 8 hours

  private constructor() {
    this.mangaRequestCaches = [];
    this.mangaCache = [];
  }

  static getInstance(): Cache {
    if (!this.instance) {
      this.instance = new this();
    }
    return this.instance;
  }

  // Request Cache methods
  hasPage(searchTerm: string, pageNumber: number): boolean {
    if (!this.hasRequest(searchTerm)) {
      return false;
    }
    const request = this.getRequest(searchTerm)!;

    if (request.hasPage(pageNumber)) {
      return true;
    }
    return false;
  }

  addPage(searchTerm: string, pageNumber: number, pageContents: Array<MangaDexTitle>, totalResult: number): void {
    if (!this.hasPage(searchTerm, pageNumber)) {
      const request = this.addRequest(searchTerm);
      request.setItemCount(totalResult);
      request.addPage(pageNumber, pageContents);
    }

    this.addMangasToCache(pageContents);
  }

  getPage(searchTerm: string, pageNumber: number): { pageCache: IMangaPageCache; totalResult: number } | undefined {
    if (!this.hasPage(searchTerm, pageNumber)) {
      return undefined;
    }

    if (this.hasRequest(searchTerm)) {
      const request = this.getRequest(searchTerm)!;
      return { pageCache: request.getPage(pageNumber)!, totalResult: request.itemCount };
    }
    return undefined;
  }

  // TODO: Use
  private isRequestCacheValid(cachedDate: Date): boolean {
    return Time.timeSince(cachedDate.getTime()) > this.MAX_REQUEST_CACHE_LIFE * 1000;
  }

  private hasRequest(searchTerm: string): boolean {
    return this.mangaRequestCaches.find((val) => val.searchParam == searchTerm) != undefined;
  }

  private getRequest(searchTerm: string): MangaRequestCache | undefined {
    return this.mangaRequestCaches.find((val) => val.searchParam == searchTerm);
  }

  private addRequest(searchTerm: string): MangaRequestCache {
    if (this.hasRequest(searchTerm)) {
      return this.getRequest(searchTerm)!;
    }

    const newRequestCache = new MangaRequestCache(searchTerm);
    this.mangaRequestCaches.push(newRequestCache);
    return newRequestCache;
  }

  // Manga Cache methods
  isMangaCached(mangaId: string): boolean {
    return this.mangaCache.find((val) => val.manga.id == mangaId) != undefined;
  }

  getMangaCache(mangaId: string): IMangaCache | undefined {
    return this.mangaCache.find((val) => val.manga.id == mangaId);
  }

  // TODO: Use
  private isMangaCacheValid(mangaId: string): boolean {
    const mangaCache = this.getMangaCache(mangaId);
    if (mangaCache) {
      if (Time.timeSince(mangaCache.cachedAt.getTime()) > this.MAX_MANGA_CACHE_LIFE * 1000) {
        return false;
      }
      return true;
    }
    return false;
  }

  addMangasToCache(mangas: Array<MangaDexTitle>): void {
    for (let i = 0; i < mangas.length; i++) {
      const manga = mangas[i];
      if (!this.mangaCache.find((val) => val.manga.id == manga.id)) {
        // Add manga to the cache
        const newMangaCache: IMangaCache = {
          manga: manga,
          cachedAt: Time.getCurrentTime(),
        };
        this.mangaCache.push(newMangaCache);
      }
    }
  }

  // Cache clearing methods
  clearRequestCache(): void {
    Stumper.warning("Clearing Request Cache", "clearRequestCache");
    this.mangaRequestCaches = [];
  }

  clearMangaCache(): void {
    Stumper.warning("Clearing Manga Cache", "clearMangaCache");
    this.mangaCache = [];
  }

  clearAllCache(): void {
    this.clearRequestCache();
    this.clearMangaCache();
  }
}
