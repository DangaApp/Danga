import { IChapter } from "../../interfaces/manga";

export default class Chapter implements IChapter {
  number: number = -1;
  constructor(
    public readonly url: string,
    public readonly title: string,
    public readonly mangaId: string,
    public readonly source: string = ""
  ) {
    const numRegex = /[0-9]+/;
    let matches = title.match(numRegex);
    if (matches && matches.length > 0) {
      this.number = parseInt(matches[0]);
    }
  }
}
