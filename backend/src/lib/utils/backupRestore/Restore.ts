import path from "path";

import { BACKUPABLE_DBS, BackupRestoreTransactionIDs } from "./common";
import { backupSpecificDBs } from "./Backup";
import { TRANSACTION_TYPE } from "../../interfaces/transactionID";

import Files from "../Files";
import Time from "../Time";
import { Logger } from "../Logger";

import SettingsDB from "../../providers/settings.database";
import UsersDB from "../../providers/users.database";
import WatchedMangaDB from "../../providers/watchedManga.database";

import { InvalidDatabaseNameException } from "../../exceptions/GeneralExceptions";

export function restore(backupZipPath: string): string {
  const transIds = BackupRestoreTransactionIDs.getInstance();

  const id = transIds.createNewID(TRANSACTION_TYPE.RESTORE);
  let promise = new Promise<void>((resolve, reject) => {
    const unzipPath = `/tmp/${Time.getBackupFormattedDate()}`;
    Files.createDirectory(unzipPath);
    Files.unzip(backupZipPath, unzipPath);

    let files = Files.getFilesInDir(unzipPath, false);

    let dbsToRestore: Array<{ name: BACKUPABLE_DBS; fileName: string }> = [];
    const dbNameRegex = /^.+_([a-zA-Z]+)\.json$/;
    files.forEach((file) => {
      let match = file.name.match(dbNameRegex);
      if (match) {
        let dbName = match[1];

        if ((dbName as BACKUPABLE_DBS) != undefined) {
          dbsToRestore.push({ name: dbName as BACKUPABLE_DBS, fileName: file.name });
        }
      }
    });

    Logger.info(`Starting DB restore for the following databases: ${dbsToRestore.map((db) => db.name).join(", ")}`, "DB Restore");

    // Backup databases before restoring
    backupSpecificDBs("/backups", ...dbsToRestore.map((db) => db.name));

    dbsToRestore.forEach((n) => {
      // Get the contents of the file
      let fileContents = Files.readStringFromFile(path.join(unzipPath, n.fileName));
      restoreDB(n.name, fileContents);
    });

    Files.deleteDirectory(unzipPath, "Cleaning up unzipped restore files");
    Logger.info(`Successfully restored the following DBs: ${dbsToRestore.map((db) => db.name).join(", ")}`, "DB Restore");
    resolve();
  });

  promise.then(() => {
    transIds.markIdComplete(id);
  });
  return id;
}

function restoreDB(dbName: BACKUPABLE_DBS, restoreString: string): void {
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
    Logger.info(`Restoring ${dbName}`, "DB Restore");
    db.import(restoreString, true);
  }
}
