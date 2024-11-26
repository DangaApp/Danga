import Stumper, { Exception } from "stumper";

class ExceptionHandler {
  public async handleException(exception: Exception): Promise<void> {
    Stumper.caughtException(exception);
    this.crashIfUntrustedException(exception);
  }

  public async handleError(error: Error): Promise<void> {
    Stumper.caughtError(error);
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
