import path from "path";

import { BACKUPABLE_DBS, BackupRestoreTransactionIDs } from "./common";
import { backupSpecificDBs } from "./Backup";
import { TRANSACTION_TYPE } from "../../interfaces/transactionID";

import Files from "../Files";
import Time from "../Time";
import Stumper from "stumper";

import SettingsDB from "../../providers/settings.database";
import UsersDB from "../../providers/users.database";
import WatchedMangaDB from "../../providers/watchedManga.database";

export function restore(backupZipPath: string): string {
  const transIds = BackupRestoreTransactionIDs.getInstance();

  const id = transIds.createNewID(TRANSACTION_TYPE.RESTORE);
  const promise = new Promise<void>((resolve) => {
    const unzipPath = `/tmp/${Time.getBackupFormattedDate()}`;
    Files.createDirectory(unzipPath);
    Files.unzip(backupZipPath, unzipPath);

    const files = Files.getFilesInDir(unzipPath, false);

    const dbsToRestore: Array<{ name: BACKUPABLE_DBS; fileName: string }> = [];
    const dbNameRegex = /^.+_([a-zA-Z]+)\.json$/;
    files.forEach((file) => {
      const match = file.name.match(dbNameRegex);
      if (match) {
        const dbName = match[1];

        if ((dbName as BACKUPABLE_DBS) != undefined) {
          dbsToRestore.push({ name: dbName as BACKUPABLE_DBS, fileName: file.name });
        }
      }
    });

    Stumper.info(
      `Starting DB restore for the following databases: ${dbsToRestore.map((db) => db.name).join(", ")}`,
      "DB Restore"
    );

    // Backup databases before restoring
    backupSpecificDBs("/backups", ...dbsToRestore.map((db) => db.name));

    dbsToRestore.forEach((n) => {
      // Get the contents of the file
      const fileContents = Files.readStringFromFile(path.join(unzipPath, n.fileName));
      restoreDB(n.name, fileContents);
    });

    Files.deleteDirectory(unzipPath, "Cleaning up unzipped restore files");
    Stumper.info(
      `Successfully restored the following DBs: ${dbsToRestore.map((db) => db.name).join(", ")}`,
      "DB Restore"
    );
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
  }

  if (db) {
    Stumper.info(`Restoring ${dbName}`, "DB Restore");
    db.import(restoreString, true);
  }
}
