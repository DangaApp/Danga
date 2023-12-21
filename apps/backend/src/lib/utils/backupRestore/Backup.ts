import path from "path";

import SettingsDB from "../../providers/settings.database";
import UsersDB from "../../providers/users.database";
import WatchedMangaDB from "../../providers/watchedManga.database";

import Files from "../Files";
import Time from "../Time";
import Stumper from "stumper";

import { BACKUPABLE_DBS, BackupRestoreTransactionIDs } from "./common";
import { TRANSACTION_TYPE } from "../../interfaces/transactionID";

function backupDB(dbName: BACKUPABLE_DBS, outDir: string): void {
  let db;
  switch (dbName) {
    case BACKUPABLE_DBS.SETTINGS:
      db = SettingsDB.getInstance();
      break;
    case BACKUPABLE_DBS.USERS:
      db = UsersDB.getInstance();
      break;
    case BACKUPABLE_DBS.WATCHED_MANGAS:
      db = WatchedMangaDB.getInstance();
      break;
  }

  if (db) {
    const exportStr = db.export();
    const fileName = `${Time.getBackupFormattedDate()}_${dbName}.json`;
    const outPath = path.join(outDir, fileName);

    Stumper.info(`Backing up db: ${dbName}`, "DB Backup");
    Files.writeStringToFile(exportStr, outPath, true);
  }
}

export function backupSpecificDBs(outDir: string, ...dbs: BACKUPABLE_DBS[]): string {
  Stumper.info(`Starting backup for following DBs: ${dbs.join(", ")}`, "DB Backup");

  const transIds = BackupRestoreTransactionIDs.getInstance();

  const id = transIds.createNewID(TRANSACTION_TYPE.BACKUP);
  const promise = new Promise<void>((resolve) => {
    // Create tmp directory in /tmp using the date as the directory name
    const tmpDir = `/tmp/${Time.getBackupFormattedDate()}`;
    Files.createDirectory(tmpDir);

    dbs.forEach((db) => {
      backupDB(db, tmpDir);
    });

    const zipFileName = `${Time.getBackupFormattedDateWithTime()}.zip`;
    Files.zipDirectory(tmpDir, outDir, zipFileName);
    Files.deleteDirectory(tmpDir, "Deleting temporary backup directory");
    Stumper.info(
      `Successfully backed up DBs: ${dbs.join(", ")}. Backup can be found here: ${path.join(outDir, zipFileName)}`,
      "DB Backup"
    );
    resolve();
  });
  promise.then(() => {
    transIds.markIdComplete(id);
  });
  return id;
}
