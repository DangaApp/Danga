import { ITransactionID, TRANSACTION_STATUS, TRANSACTION_TYPE } from "../interfaces/transactionID";

export default class TransactionID implements ITransactionID {
  status: TRANSACTION_STATUS;
  constructor(public id: string, public type: TRANSACTION_TYPE) {
    this.status = TRANSACTION_STATUS.NOT_COMPLETE;
  }
}
