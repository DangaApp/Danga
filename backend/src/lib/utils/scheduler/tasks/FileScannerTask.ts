import Task from "../Task";
import Files from "../../Files";
import LocalMangaDB from "../../../providers/localManga.database";
import { pathToInfo } from "../../namingFormat/namingFormat";
import { Logger } from "../../Logger";

export class FileScannerTask extends Task {
  constructor() {
    super("File Scanner", "Checks the file system for downloaded managas", "0 0 * * * *");
  }

  run(): void {
    const db = LocalMangaDB.getInstance();
    const mangaDir = process.env.MANGA_DIR || "/manga";

    let files = Files.getAllFilesRecursive(mangaDir);
    for (let i = 0; i < files.length; i++) {
      let file = files[0];
      let info = pathToInfo(file);
      if (info && info.formatNotMatched == true) {
        Logger.warning(`${file.toString()} does not match expected file structure`, "File Scanner");
        continue;
      }
    }
  }
}
