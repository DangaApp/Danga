import { ITitle, ITitleSource } from "../../interfaces/manga";

export default class Title implements ITitle {
  constructor(public mangaDexId: string, public title: string, public sources: Array<ITitleSource> = []) {}

  getTitleSourceFromSourceName(sourceName: string): ITitleSource | undefined {
    return this.sources.find((source) => source.sourceName == sourceName);
  }
}
