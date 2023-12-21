import Task from "../Task";
import { Sources } from "../../../sources/Sources";

export class GetNewTitlesTask extends Task {
  constructor() {
    super("Get New Titles", "Updates the cache of manga titles", "0 0 * * * *");
  }

  async run(): Promise<void> {
    await Sources.getAllTitles(true);
  }
}
