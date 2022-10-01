import Time from "./Time";
import SettingsDB from "../providers/settings.database";
import fs from "fs";
import path from "path";

enum LOG_TYPE {
  ERROR = "ERROR",
  WARNING = "WARNING",
  DEBUG = "DEBUG",
  INFO = "INFO",
  HTTP = "HTTP",
}

export enum LOG_LEVEL {
  ERROR,
  WARNING,
  INFO,
  ALL,
}

export enum OUTPUT_TYPE {
  CONSOLE,
  FILE,
}

export abstract class Logger {
  static logLocation = "/logs";
  static logName = "danga.log";

  static error(msg: unknown, mod: string = ""): void {
    const type: LOG_TYPE = LOG_TYPE.ERROR;
    const outString = this.createOutputString(type, msg, mod);
    this.output(this.getOutputType(), type, outString);
  }

  static warning(msg: unknown, mod: string = ""): void {
    if (this.getLoggingLevel() >= LOG_LEVEL.WARNING) {
      const type: LOG_TYPE = LOG_TYPE.WARNING;
      const outString = this.createOutputString(type, msg, mod);
      this.output(this.getOutputType(), type, outString);
    }
  }

  static info(msg: unknown, mod: string = ""): void {
    if (this.getLoggingLevel() >= LOG_LEVEL.INFO) {
      const type: LOG_TYPE = LOG_TYPE.INFO;
      const outString = this.createOutputString(type, msg, mod);
      this.output(this.getOutputType(), type, outString);
    }
  }

  static debug(msg: unknown, mod: string = ""): void {
    if (this.getLoggingLevel() >= LOG_LEVEL.ALL) {
      const type: LOG_TYPE = LOG_TYPE.DEBUG;
      const outString = this.createOutputString(type, msg, mod);
      this.output(this.getOutputType(), type, outString);
    }
  }

  static httpLog(method: string, url: string, status: number): void {
    if (this.getLoggingLevel() >= LOG_LEVEL.ALL) {
      this.output(this.getOutputType(), LOG_TYPE.HTTP, `${Time.getFormattedDate()} - ${method}:${url} ${status}`);
    }
  }

  private static getLoggingLevel(): LOG_LEVEL {
    const settingsDB = SettingsDB.getInstance();
    return settingsDB.getLogLevel();
  }

  private static getOutputType(): OUTPUT_TYPE {
    const settingsDB = SettingsDB.getInstance();
    return settingsDB.getLoggingType();
  }

  private static createOutputString(type: LOG_TYPE, msg: unknown, mod: string): string {
    if (mod) {
      return `${Time.getFormattedDate()} - ${type}(${mod}): ${msg}`;
    } else {
      return `${Time.getFormattedDate()} - ${type}: ${msg}`;
    }
  }

  private static output(outputType: OUTPUT_TYPE, logType: LOG_TYPE, outString: string): void {
    // Only output to a file when the process is running in a docker container
    if (outputType === OUTPUT_TYPE.FILE && process.env.DOCKER == "true") {
      fs.appendFileSync(path.join(this.logLocation, this.logName), outString);
    } else {
      if (logType == LOG_TYPE.ERROR) {
        console.error(outString);
      } else if (logType === LOG_TYPE.WARNING) {
        console.warn(outString);
      } else if (logType === LOG_TYPE.DEBUG) {
        console.debug(outString);
      } else if (logType === LOG_TYPE.INFO) {
        console.info(outString);
      } else if (logType === LOG_TYPE.HTTP) {
        console.log(outString);
      }
    }
  }
}
