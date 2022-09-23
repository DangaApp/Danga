import { ITransactionID, TRANSACTION_STATUS } from "../interfaces/transactionID";

export default class TransactionID implements ITransactionID {
  status: TRANSACTION_STATUS;
  constructor(public id: string) {
    this.status = TRANSACTION_STATUS.NOT_COMPLETE;
  }
}
