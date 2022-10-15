export interface ITitle {
  title: string;
  id: string;
  posterUrl: string;
  sources: Array<string>;
}

export interface IChapter {
  url: string;
  title: string;
  number: number;
  mangaId: string;
  source?: string;
}

export interface IPage {
  url: string;
  fileName: string;
  pageNumber: number;
  chapterTitle: string;
}
