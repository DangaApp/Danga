import fs from "fs";
import path from "path";

import LocalManga from "../../models/db/LocalManga";
import LocalMangaDB from "../../providers/localManga.database";

const supportedExtensions: Array<string> = [".zip", ".rar", ".cbr", ".cbz", ".cb7", ".cbt", ".tar.gz"];

export function ScanManga(dirPath: string): Array<LocalManga> {
  const db = LocalMangaDB.getInstance();

  // Clear out the local manga in the DB
  db.deleteAll();

  let localManagas: Array<LocalManga> = [];
  let directories = fs.readdirSync(dirPath, { withFileTypes: true });
  directories.forEach((dir) => {
    let mangaName = "";
    let chapters: Array<number> = [];
    if (dir.isDirectory()) {
      mangaName = dir.name;
      let mangas = fs.readdirSync(path.join(dirPath, dir.name), { withFileTypes: true });
      mangas.forEach((manga) => {
        if (manga.isFile()) {
          let parsed = path.parse(manga.name);
          let fileName = parsed.name;
          let ext = parsed.ext;
          if (supportedExtensions.includes(ext)) {
            const regex = /^.*[0-9]+.*$/;
            let match = fileName.match(regex);
            let chapterNum = match?.at(0);
            if (chapterNum != undefined) {
              chapters.push(parseInt(chapterNum));
            }
          }
        }
      });
      let newManga = new LocalManga(path.join(dirPath, mangaName), mangaName, chapters);
      localManagas.push(newManga);
      checkDB(newManga);
    }
  });
  return localManagas;
}

function checkDB(manga: LocalManga): void {
  const db = LocalMangaDB.getInstance();
  let key = db.getKeyByTitle(manga.title);
  if (key) {
    // Should never be called since the DB is deleted when the scanner starts
    db.updateKeyObj(key, manga);
  } else {
    db.addMangaObj(manga);
  }
}
