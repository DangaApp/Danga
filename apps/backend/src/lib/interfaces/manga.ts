export interface ITitle {
  title: string;
  cleanTitle: string;
  sources: Array<ITitleSource>;
}

export interface ITitleSource {
  sourceName: string;
  mangaId: string;
}

export interface IChapter {
  title: string;
  number: number;
  sources: Array<IChapterSource>;
}

export interface IChapterSource {
  sourceName: string;
  url: string;
  mangaId: string;
}

export interface IPage {
  url: string;
  fileName: string;
  pageNumber: number;
  chapterTitle: string;
}
