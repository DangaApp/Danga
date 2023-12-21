import IMangaPageCache from "./mangaPageCache";

export default interface IMangaRequestCache {
  searchParam: string;
  pageCache: Array<IMangaPageCache>;
}
