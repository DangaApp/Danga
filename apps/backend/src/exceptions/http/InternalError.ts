import { HttpError } from "./HttpError";

export class InternalError extends HttpError {
  constructor(message: string) {
    super("InternalError", message, 500);
  }
}
