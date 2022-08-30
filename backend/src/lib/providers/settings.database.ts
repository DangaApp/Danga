import Enmap from "enmap";

import { IMediaManagement, ISystem } from "../interfaces/db/settings";
import { LOG_LEVEL } from "../utils/logger";

export abstract class SettingsDB {
  private static db = new Enmap({
    name: "settings",
    autoEnsure: {
      mediaManagement: {
        saveFormat: "",
      },
      system: {
        loggingLevel: 3,
        logsToKeep: 5,
        enableAutoBackup: true,
        autoBackupInterval: 7,
        autoBackupsToKeep: 5,
      },
    },
  });

  // Categories
  static getMediaManagement(): IMediaManagement {
    return this.db.get("mediaManagement");
  }

  static getSystem(): ISystem {
    return this.db.get("system");
  }

  // Media Management
  static setSaveFormat(newVal: string): void {
    this.db.set("mediaManagement", newVal, "saveFormat");
  }

  static getSaveFormat(): string {
    return this.db.get("mediaManagement", "saveFormat");
  }

  // System
  static setLogLevel(newLevel: LOG_LEVEL): void {
    this.db.set("system", newLevel, "loggingLevel");
  }

  static getLogLevel(): LOG_LEVEL {
    return this.db.get("system", "loggingLevel");
  }

  static setLogsToKeep(newVal: number): void {
    this.db.set("system", newVal, "logsToKeep");
  }

  static getLogsToKeep(): number {
    return this.db.get("system", "logsToKeep");
  }

  static setEnableAutoBackup(newVal: boolean): void {
    this.db.set("system", newVal, "enableAutoBackup");
  }

  static getEnableAutoBackup(): boolean {
    return this.db.get("system", "enableAutoBackup");
  }

  static setAutoBackupInterval(newVal: number): void {
    this.db.set("system", newVal, "autoBackupInterval");
  }

  static getAutoBackupInterval(): number {
    return this.db.get("system", "autoBackupInterval");
  }

  static setAutoBackupsToKeep(newVal: number): void {
    this.db.set("system", newVal, "autoBackupsToKeep");
  }

  static getAutoBackupsToKeep(): number {
    return this.db.get("system", "autoBackupsToKeep");
  }
}
