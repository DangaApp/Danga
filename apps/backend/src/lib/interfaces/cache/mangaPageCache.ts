import { MangaDexTitle } from "../../models/mangas/MangaDex";

export default interface IMangaPageCache {
  pageNumber: number;
  pageContents: Array<MangaDexTitle>;
  requestedAt: Date;
}
