import { Request, Response, NextFunction } from "express";
import Stumper from "stumper";

export default class LoggerMiddleware {
  private static instance: LoggerMiddleware;

  private constructor() {}

  static getInstance(): LoggerMiddleware {
    if (!LoggerMiddleware.instance) {
      LoggerMiddleware.instance = new LoggerMiddleware();
    }
    return LoggerMiddleware.instance;
  }

  expressLogger(req: Request, res: Response, next: NextFunction): void {
    Stumper.httpLog(req.method, req.url, res.statusCode);
    next();
  }
}
