export interface IWatchedManga {
  title: string;
  id: string;
  source: string;
  createDate: number;
  updateDate: number;
  chapters: Array<number>;
}

export interface IUpdateWatchedManga {
  updateDate?: number;
  source?: string;
  chapters?: Array<number>;
}
