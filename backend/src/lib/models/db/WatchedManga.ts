import { IWatchedManga, IWhatToWatch } from "../../interfaces/db/watchedManga";

import Time from "../../utils/Time";

export default class WatchedManga implements IWatchedManga {
  createDate: number;
  updateDate: number;
  constructor(
    public title: string,
    public id: string,
    public sources: Array<string>,
    public whatToWatch: IWhatToWatch
  ) {
    this.createDate = Time.getCurrentTime().getTime();
    this.updateDate = -1;
  }
}
