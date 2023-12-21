import TransactionID from "../../models/TransactionID";
import { TRANSACTION_STATUS, TRANSACTION_TYPE } from "../../interfaces/transactionID";
import { customAlphabet } from "nanoid";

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
    const transId = this.findTransIdFromId(id);
    if (transId) {
      transId.status = TRANSACTION_STATUS.COMPLETE;
    }
  }

  getIdStatus(id: string): TRANSACTION_STATUS | undefined {
    const transId = this.findTransIdFromId(id);
    if (transId) {
      return transId.status;
    }
    return undefined;
  }

  private findTransIdFromId(id: string): TransactionID | undefined {
    return this.currentIDs.find((i) => i.id == id);
  }

  private generateID(): string {
    const idLength = 7;
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    const nanoid = customAlphabet(characters, idLength);
    return nanoid();
  }
}
