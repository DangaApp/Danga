export interface ITransactionID {
  id: string;
  status: TRANSACTION_STATUS;
}

export enum TRANSACTION_STATUS {
  NOT_COMPLETE,
  COMPLETE,
}
