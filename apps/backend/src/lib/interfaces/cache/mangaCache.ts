import { MangaDexTitle } from "../../models/mangas/MangaDex";

export default interface IMangaCache {
  manga: MangaDexTitle;
  cachedAt: Date;
}
