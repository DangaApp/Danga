import Manga from "../../models/mangas/Manga";

export interface ILocalManga {
  dirPath: string;
  manga: Manga;
  sources: Array<string>;
  chapters: Array<number>;
}
