import TransactionID from "../../models/TransactionID";
import { TRANSACTION_STATUS, TRANSACTION_TYPE } from "../../interfaces/transactionID";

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

  createNewID(type: TRANSACTION_TYPE): string {
    const id = this.generateID();
    this.currentIDs.push(new TransactionID(id, type));
    return id;
  }

  markIdComplete(id: string): void {
    let transId = this.findTransIdFromId(id);
    if (transId) {
      transId.status = TRANSACTION_STATUS.COMPLETE;
    }
  }

  getIdStatus(id: string): TRANSACTION_STATUS | undefined {
    let transId = this.findTransIdFromId(id);
    if (transId) {
      return transId.status;
    }
    return undefined;
  }

  removeAllIDs(): void {
    this.currentIDs = [];
  }

  private findTransIdFromId(id: string): TransactionID | undefined {
    return this.currentIDs.find((i) => i.id == id);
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
