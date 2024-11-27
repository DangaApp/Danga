import { Exception } from "../exceptions/Exception";
import { logger } from "../utils/logger";

class ExceptionHandler {
  public async handleException(exception: Exception): Promise<void> {
    logger.error(exception);
    this.crashIfUntrustedException(exception);
  }

  public async handleError(error: Error): Promise<void> {
    logger.error(error);
    // TODO: Provide other error handling logic
    process.exit(1);
  }

  private crashIfUntrustedException(exception: Exception): void {
    if (exception.isCatastrophic) {
      process.exit(1);
    }
  }
}

export const handler = new ExceptionHandler();
