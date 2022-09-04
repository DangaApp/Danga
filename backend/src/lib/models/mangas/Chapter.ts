import { IChapter } from "../../interfaces/manga";

export class Chapter implements IChapter {
  constructor(public url: string, public title: string, public mangaId: string) {}
}
