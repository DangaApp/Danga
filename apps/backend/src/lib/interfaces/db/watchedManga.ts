export interface IWatchedManga {
  mangaDexId: string;
  createDate: number;
  updateDate: number;
  whatToWatch: IWhatToWatch;
}

export interface IWhatToWatch {
  all: boolean;

  specificChapters: boolean;
  chapters?: Array<number>;

  allFuture: boolean;
  startFromChapter?: number;
}
