import IMangaRequestCache from "../interfaces/cache/mangaRequestCache";
import IMangaPageCache from "../interfaces/cache/mangaPageCache";
import { IMangaDexTitle } from "../interfaces/mangaDex";
import Time from "../utils/Time";

export default class MangaRequestCache implements IMangaRequestCache {
  pageCache: Array<IMangaPageCache>;
  constructor(public readonly searchParam: string) {
    this.pageCache = [];
  }

  hasPage(pageNumber: number): boolean {
    return this.pageCache.find((val) => val.pageNumber == pageNumber) != undefined;
  }

  getPage(pageNumber: number): IMangaPageCache | undefined {
    return this.pageCache.find((val) => val.pageNumber == pageNumber);
  }

  addPage(pageNumber: number, pageContents: Array<IMangaDexTitle>): void {
    this.deletePage(pageNumber);
    const newPageCache: IMangaPageCache = {
      pageNumber: pageNumber,
      pageContents: pageContents,
      requestedAt: Time.getCurrentTime(),
    };

    this.pageCache.push(newPageCache);
  }

  deletePage(pageNumber: number): boolean {
    if (this.hasPage(pageNumber)) {
      this.pageCache = this.pageCache.filter((val) => val.pageNumber != pageNumber);
      return true;
    }
    return false;
  }
}
