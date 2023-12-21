import { IChapterSource } from "../../interfaces/manga";

export default class ChapterSource implements IChapterSource {
  constructor(public sourceName: string, public url: string, public mangaId: string) {}
}
