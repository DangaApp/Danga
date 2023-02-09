import MangaRequestCache from "../models/MangaRequestCache";
import { Logger } from "./Logger";

export default class RequestCache {
  private static instance: RequestCache;

  private mangaRequestCaches: Array<MangaRequestCache>;

  private constructor() {
    this.mangaRequestCaches = [];
  }

  static getInstance(): RequestCache {
    if (!this.instance) {
      this.instance = new this();
    }
    return this.instance;
  }

  hasRequest(request: string): boolean {
    return this.mangaRequestCaches.find((val) => val.searchParam == request) != undefined;
  }

  getRequest(request: string): MangaRequestCache | undefined {
    return this.mangaRequestCaches.find((val) => val.searchParam == request);
  }

  addRequest(request: string): MangaRequestCache {
    if (this.hasRequest(request)) {
      return this.getRequest(request)!;
    }

    const newRequestCache = new MangaRequestCache(request);
    this.mangaRequestCaches.push(newRequestCache);
    return newRequestCache;
  }

  clearCache(): void {
    Logger.warning("Clearing Manga Request Cache", "clearCache");
    this.mangaRequestCaches = [];
  }
}
