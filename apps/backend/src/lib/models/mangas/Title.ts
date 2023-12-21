import TitleSource from "./TitleSource";
import { ITitle } from "../../interfaces/manga";
import { sanitizeName } from "../../utils/allMangaDB/util";

export default class Title implements ITitle {
  cleanTitle: string;
  constructor(public title: string, public sources: Array<TitleSource> = []) {
    this.cleanTitle = sanitizeName(title);
  }

  getTitleSourceFromSourceName(sourceName: string): TitleSource | undefined {
    return this.sources.find((source) => source.sourceName == sourceName);
  }
}
