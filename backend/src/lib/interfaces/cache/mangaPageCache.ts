import { IMangaDexTitle } from "../mangaDex";

export default interface IMangaPageCache {
  pageNumber: number;
  pageContents: Array<IMangaDexTitle>;
  requestedAt: Date;
}
