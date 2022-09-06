import { ILocalManga } from "../../interfaces/db/localManga";

export default class LocalManga implements ILocalManga {
  constructor(public path: string, public title: string, public chapters: Array<number>) {}
}
