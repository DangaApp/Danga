import { HttpError } from "./HttpError";

export class AuthorizationError extends HttpError {
  constructor(message: string) {
    super("AuthorizationError", message, 403);
  }
}
