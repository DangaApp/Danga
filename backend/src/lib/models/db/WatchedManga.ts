import { IWatchedManga } from "../../interfaces/db/watchedManga";

export default class WatchedManga implements IWatchedManga {
  constructor(public title: string, public id: string, public source: string, public createDate: number) {}
}
