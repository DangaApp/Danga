import path from "path";

import SettingsDB from "../../providers/settings.database";
import UsersDB from "../../providers/users.database";
import WatchedMangaDB from "../../providers/watchedManga.database";

import { InvalidDatabaseNameException } from "../../exceptions/GeneralExceptions";

import Files from "../Files";
import Time from "../Time";
import { Logger } from "../Logger";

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
    default:
      throw new InvalidDatabaseNameException(dbName);
  }

  if (db) {
    let exportStr = db.export();
    let fileName = `${Time.getBackupFormattedDate()}_${dbName}.json`;
    let outPath = path.join(outDir, fileName);

    Logger.info(`Backing up db: ${dbName}`, "DB Backup");
    Files.writeStringToFile(exportStr, outPath, true);
  }
}

export function backupSpecificDBs(outDir: string, ...dbs: BACKUPABLE_DBS[]): string {
  Logger.info(`Starting backup for following DBs: ${dbs.join(", ")}`, "DB Backup");

  const transIds = BackupRestoreTransactionIDs.getInstance();

  const id = transIds.createNewID(TRANSACTION_TYPE.BACKUP);
  let promise = new Promise<void>((resolve, reject) => {
    // Create tmp directory in /tmp using the date as the directory name
    const tmpDir = `/tmp/${Time.getBackupFormattedDate()}`;
    Files.createDirectory(tmpDir);

    dbs.forEach((db) => {
      backupDB(db, tmpDir);
    });

    const zipFileName = `${Time.getBackupFormattedDateWithTime()}.zip`;
    Files.zipDirectory(tmpDir, outDir, zipFileName);
    Files.deleteDirectory(tmpDir, "Deleting temporary backup directory");
    Logger.info(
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
