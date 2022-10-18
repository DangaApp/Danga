import path from "path";

import Task from "../Task";
import Files from "../../Files";
import LocalMangaDB from "../../../providers/localManga.database";
import { pathToInfo } from "../../namingFormat/namingFormat";
import { Logger } from "../../Logger";
import { Sources } from "../../../sources/Sources";

export class FileScannerTask extends Task {
  constructor() {
    super("File Scanner", "Checks the file system for downloaded managas", "0 0 * * * *");
  }

  async run(): Promise<void> {
    const supportedExtensions: Array<string> = [".zip", ".rar", ".cbr", ".cbz", ".cb7", ".cbt", ".tar.gz"];
    const db = LocalMangaDB.getInstance();
    const mangaDir = process.env.MANGA_DIR || "/manga";

    // Delete all from db
    // TODO: Future: Change to update what is currently in the db
    // Everything is deleted now incase the user deleted a folder or file
    db.removeAllExceptSchemaVersion();

    const files = Files.getAllFilesRecursive(mangaDir);
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      file.path = file.path.replace(mangaDir, "");
      if (!supportedExtensions.includes(path.parse(file.fileName).ext)) {
        Logger.warning(`${file.toString()} is not one of the supported file extensions`, "File Scanner");
        continue;
      }
      const info = pathToInfo(file);
      if (info && info.formatNotMatched == true) {
        Logger.warning(`${file.toString()} does not match expected file structure`, "File Scanner");
        continue;
      }

      if (info?.mangaTitle && info?.chapterNumber) {
        const idAndSource = await Sources.getIdFromTitle(info.mangaTitle);
        if (idAndSource) {
          const manga = await Sources.getManga(idAndSource.sources[0], idAndSource.id);
          if (manga) {
            if (!db.hasManga(manga.id)) {
              db.addManga(file.path, manga, idAndSource.sources, [info.chapterNumber]);
            } else {
              db.addChapter(manga.id, info.chapterNumber);
            }
          }
        }
      }
    }
  }
}
