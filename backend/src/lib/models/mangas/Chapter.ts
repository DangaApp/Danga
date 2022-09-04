import { IChapter } from "../../interfaces/manga";

export default class Chapter implements IChapter {
  constructor(public url: string, public title: string, public mangaId: string) {}
}
