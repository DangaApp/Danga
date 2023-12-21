export interface ITransactionID {
  id: string;
  status: TRANSACTION_STATUS;
  type: TRANSACTION_TYPE;
}

export enum TRANSACTION_STATUS {
  NOT_COMPLETE,
  COMPLETE,
}

export enum TRANSACTION_TYPE {
  BACKUP = "backup",
  RESTORE = "restore",
}
