import { IChapter, IChapterSource } from "../../interfaces/manga";

export default class Chapter implements IChapter {
  number = -1;
  constructor(public mangaDexId: string, public title: string, public sources: Array<IChapterSource> = []) {
    const numRegex = /[0-9]+/;
    const matches = title.match(numRegex);
    if (matches && matches.length > 0) {
      this.number = parseInt(matches[0]);
    }
  }

  getChapterSourceFromSourceName(sourceName: string): IChapterSource | undefined {
    return this.sources.find((source) => source.sourceName == sourceName);
  }
}
