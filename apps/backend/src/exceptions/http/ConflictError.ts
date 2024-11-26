import { HttpError } from "./HttpError";

export class ConflictError extends HttpError {
  constructor(message: string) {
    super("ConflictError", message, 409);
  }
}
