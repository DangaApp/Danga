import { Time } from "./time";

// TODO: Add a configuarable logging level
enum LOG_TYPE {
  ERROR = "ERROR",
  WARNING = "WARNING",
  INFO = "INFO",
  DEBUG = "DEBUG",
  LOG = "LOG",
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
    const type: LOG_TYPE = LOG_TYPE.WARNING;
    if (!mod) {
      console.error(`${Time.getFormattedDate()} - ${type}(${mod}): ${msg})`);
    } else {
      console.error(`${Time.getFormattedDate()} -${type}: ${msg})`);
    }
  }

  static info(msg: string | unknown, mod: string = ""): void {
    const type: LOG_TYPE = LOG_TYPE.INFO;
    if (!mod) {
      console.error(`${Time.getFormattedDate()} - ${type}(${mod}): ${msg})`);
    } else {
      console.error(`${Time.getFormattedDate()} -${type}: ${msg})`);
    }
  }

  static debug(msg: string | unknown, mod: string = ""): void {
    const type: LOG_TYPE = LOG_TYPE.DEBUG;
    if (!mod) {
      console.error(`${Time.getFormattedDate()} - ${type}(${mod}): ${msg})`);
    } else {
      console.error(`${Time.getFormattedDate()} -${type}: ${msg})`);
    }
  }

  static log(msg: string | unknown, mod: string = ""): void {
    const type: LOG_TYPE = LOG_TYPE.LOG;
    if (!mod) {
      console.error(`${Time.getFormattedDate()} - ${type}(${mod}): ${msg})`);
    } else {
      console.error(`${Time.getFormattedDate()} -${type}: ${msg})`);
    }
  }
}
