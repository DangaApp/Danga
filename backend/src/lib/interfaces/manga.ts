export interface ITitle {
  title: string;
  id: string;
  posterUrl: string;
  sources: Array<string>;
}

export interface IManga {
  id: string;
  url: string;
  title: string;
  details: IMangaDetails;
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

export interface IMangaDetails {
  authors: string;
  genres: string;
  releaseDate: string;
  status: string;
  description: string;
}
