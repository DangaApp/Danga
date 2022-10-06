export interface IWatchedManga {
  title: string;
  id: string;
  sources: Array<string>;
  createDate: number;
  updateDate: number;
  whatToWatch: IWhatToWatch;
}

export interface IUpdateWatchedManga {
  updateDate?: number;
  source?: string;
  chapters?: Array<number>;
}

export interface IWhatToWatch {
  all: boolean;

  specificChapters: boolean;
  chapters?: Array<number>;

  allFuture: boolean;
  startFromChapter?: number;
}
