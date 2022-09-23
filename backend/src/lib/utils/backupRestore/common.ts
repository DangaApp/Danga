import TransactionID from "../../models/TransactionID";
import { TRANSACTION_STATUS } from "../../interfaces/transactionID";

// There is no point in backing up the localManga db since it gets blown away every time there is a scan
export enum BACKUPABLE_DBS {
  SETTINGS = "settings",
  USERS = "users",
  WATCHED_MANGAS = "watchedManga",
}

export class BackupRestoreTransactionIDs {
  private static instance: BackupRestoreTransactionIDs;

  private currentIDs: Array<TransactionID> = [];

  private constructor() {}

  static getInstance(): BackupRestoreTransactionIDs {
    if (!BackupRestoreTransactionIDs.instance) {
      BackupRestoreTransactionIDs.instance = new BackupRestoreTransactionIDs();
    }
    return BackupRestoreTransactionIDs.instance;
  }

  createNewID() {
    const id = this.generateID();
    this.currentIDs.push(new TransactionID(id));
  }

  markIdComplete(id: string): void {
    let obj = this.currentIDs.find((i) => i.id == id);
    if (obj) {
      obj.status = TRANSACTION_STATUS.COMPLETE;
    }
  }

  removeAllIDs(): void {
    this.currentIDs = [];
  }

  private generateID(): string {
    let result = "";
    const idLength = 5;
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    do {
      for (let i = 0; i < idLength; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
      }
    } while (this.doesIDExist(result));

    return result;
  }

  private doesIDExist(id: string): boolean {
    return this.currentIDs.findIndex((i) => i.id == id) != -1;
  }
}
