export interface ITitle {
  mangaDexId: string;
  title: string;
  sources: Array<ITitleSource>;
}

export interface ITitleSource {
  sourceName: string;
  id: string;
}

export interface IChapter {
  mangaDexId: string;
  title: string;
  number: number;
  sources: Array<IChapterSource>;
}

export interface IChapterSource {
  sourceName: string;
  url: string;
  sourceId: string;
}

export interface IPage {
  url: string;
  fileName: string;
  pageNumber: number;
  chapterTitle: string;
}
