export abstract class HttpError extends Error {
  public readonly statusCode: number;
  constructor(name: string, message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.name = name;
  }
}
