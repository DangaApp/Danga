import { ILocalManga } from "../../interfaces/db/localManga";

export default class LocalManga implements ILocalManga {
  mangaDexId: string;
  dirPath: string;
  chapters: Array<number>;

  constructor(dirPath: string, mangaDexId: string, chapters: Array<number>) {
    this.dirPath = dirPath;
    this.mangaDexId = mangaDexId;
    this.chapters = chapters;
  }
}
