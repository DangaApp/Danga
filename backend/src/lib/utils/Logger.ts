import Time from "./Time";
import SettingsDB from "../providers/settings.database";

enum LOG_TYPE {
  ERROR = "ERROR",
  WARNING = "WARNING",
  DEBUG = "DEBUG",
  INFO = "INFO",
  LOG = "LOG",
}

export enum LOG_LEVEL {
  ERROR,
  WARNING,
  INFO,
  ALL,
}

export abstract class Logger {
  static error(msg: unknown, mod: string = ""): void {
    const type: LOG_TYPE = LOG_TYPE.ERROR;
    if (mod) {
      console.error(`${Time.getFormattedDate()} - ${type}(${mod}): ${msg}`);
    } else {
      console.error(`${Time.getFormattedDate()} - ${type}: ${msg}`);
    }
  }

  static warning(msg: unknown, mod: string = ""): void {
    if (this.getLoggingLevel() >= LOG_LEVEL.WARNING) {
      const type: LOG_TYPE = LOG_TYPE.WARNING;
      if (mod) {
        console.error(`${Time.getFormattedDate()} - ${type}(${mod}): ${msg}`);
      } else {
        console.error(`${Time.getFormattedDate()} - ${type}: ${msg}`);
      }
    }
  }

  static info(msg: unknown, mod: string = ""): void {
    if (this.getLoggingLevel() >= LOG_LEVEL.INFO) {
      const type: LOG_TYPE = LOG_TYPE.INFO;
      if (mod) {
        console.error(`${Time.getFormattedDate()} - ${type}(${mod}): ${msg}`);
      } else {
        console.error(`${Time.getFormattedDate()} - ${type}: ${msg}`);
      }
    }
  }

  static debug(msg: unknown, mod: string = ""): void {
    if (this.getLoggingLevel() >= LOG_LEVEL.ALL) {
      const type: LOG_TYPE = LOG_TYPE.DEBUG;
      if (mod) {
        console.error(`${Time.getFormattedDate()} - ${type}(${mod}): ${msg}`);
      } else {
        console.error(`${Time.getFormattedDate()} - ${type}: ${msg}`);
      }
    }
  }

  static httpLog(method: string, url: string, status: number, body: any): void {
    if (this.getLoggingLevel() >= LOG_LEVEL.ALL) {
      console.log(`${Time.getFormattedDate()} - ${method}:${url} Code: ${status} Body: ${body}`);
    }
  }

  private static getLoggingLevel(): LOG_LEVEL {
    const settingsDB = SettingsDB.getInstance();
    return settingsDB.getLogLevel();
  }
}
