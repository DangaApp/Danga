import { ILocalManga } from "../../interfaces/db/localManga";
import Manga from "../mangas/Manga";

export default class LocalManga implements ILocalManga {
  dirPath: string;
  manga: Manga;
  sources: Array<string>;
  chapters: Array<number>;

  constructor(dirPath: string, manga: Manga, sources: Array<string>, chapters: Array<number>) {
    this.dirPath = dirPath;
    this.manga = manga;
    this.sources = sources;
    this.chapters = chapters;
  }
}
