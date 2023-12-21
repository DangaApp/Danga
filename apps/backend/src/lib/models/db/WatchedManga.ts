import { IWatchedManga, IWhatToWatch } from "../../interfaces/db/watchedManga";

import Time from "../../utils/Time";

export default class WatchedManga implements IWatchedManga {
  createDate: number;
  updateDate: number;
  constructor(public mangaDexId: string, public whatToWatch: IWhatToWatch) {
    this.createDate = Time.getCurrentTime().getTime();
    this.updateDate = -1;
  }
}
