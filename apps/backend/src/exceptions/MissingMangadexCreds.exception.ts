import { Exception } from "./Exception";

export class MissingMangadexCreds extends Exception {
  constructor() {
    super("MangaDex username or password not set", 100, true);
  }
}
