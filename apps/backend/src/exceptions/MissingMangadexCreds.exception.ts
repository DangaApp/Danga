import { Exception } from "./Exception";

export class MissingMangadexCreds extends Exception {
  constructor() {
    super("MangaDex username, password, clientId, or clientSecret not set", 100, true);
  }
}
