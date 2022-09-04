// TODO: Find out why getting the logging level isnt working
import { Time } from "./time";
import { SettingsDB } from "../providers/settings.database";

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
  DEBUG,
  ALL,
}

export abstract class Logger {
  static error(msg: string | unknown, mod: string = ""): void {
    const type: LOG_TYPE = LOG_TYPE.ERROR;
    if (!mod) {
      console.error(`${Time.getFormattedDate()} - ${type}(${mod}): ${msg})`);
    } else {
      console.error(`${Time.getFormattedDate()} -${type}: ${msg})`);
    }
  }

  static warning(msg: string | unknown, mod: string = ""): void {
    if (this.getLoggingLevel() >= LOG_LEVEL.WARNING) {
      const type: LOG_TYPE = LOG_TYPE.WARNING;
      if (!mod) {
        console.error(`${Time.getFormattedDate()} - ${type}(${mod}): ${msg})`);
      } else {
        console.error(`${Time.getFormattedDate()} -${type}: ${msg})`);
      }
    }
  }

  static debug(msg: string | unknown, mod: string = ""): void {
    if (this.getLoggingLevel() >= LOG_LEVEL.DEBUG) {
      const type: LOG_TYPE = LOG_TYPE.DEBUG;
      if (!mod) {
        console.error(`${Time.getFormattedDate()} - ${type}(${mod}): ${msg})`);
      } else {
        console.error(`${Time.getFormattedDate()} -${type}: ${msg})`);
      }
    }
  }

  static info(msg: string | unknown, mod: string = ""): void {
    if (this.getLoggingLevel() >= LOG_LEVEL.ALL) {
      const type: LOG_TYPE = LOG_TYPE.INFO;
      if (!mod) {
        console.error(`${Time.getFormattedDate()} - ${type}(${mod}): ${msg})`);
      } else {
        console.error(`${Time.getFormattedDate()} -${type}: ${msg})`);
      }
    }
  }

  static log(msg: string | unknown, mod: string = ""): void {
    if (this.getLoggingLevel() >= LOG_LEVEL.ALL) {
      const type: LOG_TYPE = LOG_TYPE.LOG;
      if (!mod) {
        console.error(`${Time.getFormattedDate()} - ${type}(${mod}): ${msg})`);
      } else {
        console.error(`${Time.getFormattedDate()} -${type}: ${msg})`);
      }
    }
  }

  private static getLoggingLevel(): LOG_LEVEL {
    const settingsDB = SettingsDB.getInstance();
    return settingsDB.getLogLevel();
  }
}
