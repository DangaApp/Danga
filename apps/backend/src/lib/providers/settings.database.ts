import Database from "../providers/database";

import { IMediaManagementSettings, ISystemSettings, IMangaDexSettings } from "../interfaces/db/settings";
import { LOG_LEVEL } from "stumper";
import { ArchiveFileEndings } from "../models/db/settings";

// TODO: Move to own file or add file functionality to stumper
enum OUTPUT_TYPE {
  CONSOLE,
  FILE,
}

export default class SettingsDB extends Database {
  private static instance: SettingsDB;

  private constructor() {
    const convertToNewSchema = () => {};
    super("settings", 1, convertToNewSchema);

    const defaults: {
      firstTimeSetupNeeded: boolean;
      mangaDex: IMangaDexSettings;
      mediaManagement: IMediaManagementSettings;
      system: ISystemSettings;
    } = {
      firstTimeSetupNeeded: true,
      mangaDex: {
        username: "",
        password: "",
      },
      mediaManagement: {
        dirSaveFormat: "%AUTHOR%/%TITLE%",
        fileSaveFormat: "%CHAPTER_TITLE%",
        archiveFileEndings: ArchiveFileEndings.CBZ,
      },
      system: {
        loggingType: 0,
        loggingLevel: 3,
        logsToKeep: 5,
        enableAutoBackup: true,
        autoBackupInterval: 7,
        autoBackupsToKeep: 5,
      },
    };

    if (!this.db.has("firstTimeSetupNeeded")) {
      this.db.set("firstTimeSetupNeeded", defaults.firstTimeSetupNeeded);
    }

    if (!this.db.has("mangaDex")) {
      this.db.set("mangaDex", defaults.mangaDex);
    }

    if (!this.db.has("mediaManagement")) {
      this.db.set("mediaManagement", defaults.mediaManagement);
    }

    if (!this.db.has("system")) {
      this.db.set("system", defaults.system);
    }
  }

  static getInstance(): SettingsDB {
    if (!SettingsDB.instance) {
      SettingsDB.instance = new SettingsDB();
    }
    return SettingsDB.instance;
  }

  // Categories
  getMediaManagement(): IMediaManagementSettings {
    return this.db.get("mediaManagement");
  }

  getSystem(): ISystemSettings {
    return this.db.get("system");
  }

  getMangaDex(): IMangaDexSettings {
    return this.db.get("mangaDex");
  }

  // Media Management
  setDirectorySaveFormat(newVal: string): void {
    this.db.set("mediaManagement", newVal, "dirSaveFormat");
  }

  getDirectorySaveFormat(): string {
    return this.db.get("mediaManagement", "dirSaveFormat");
  }

  setFileSaveFormat(newVal: string): void {
    this.db.set("mediaManagement", newVal, "fileSaveFormat");
  }

  getFileSaveFormat(): string {
    return this.db.get("mediaManagement", "fileSaveFormat");
  }

  setArchiveFileEndings(newVal: ArchiveFileEndings): void {
    this.db.set("mediaManagement", newVal, "archiveFileEndings");
  }

  getArchiveFileEndings(): ArchiveFileEndings {
    return this.db.get("mediaManagement", "archiveFileEndings");
  }

  // System
  setLoggingType(newType: OUTPUT_TYPE): void {
    this.db.set("system", newType, "loggingType");
  }

  getLoggingType(): OUTPUT_TYPE {
    return this.db.get("system", "loggingType");
  }

  setLogLevel(newLevel: LOG_LEVEL): void {
    this.db.set("system", newLevel, "loggingLevel");
  }

  getLogLevel(): LOG_LEVEL {
    return this.db.get("system", "loggingLevel");
  }

  setLogsToKeep(newVal: number): void {
    this.db.set("system", newVal, "logsToKeep");
  }

  getLogsToKeep(): number {
    return this.db.get("system", "logsToKeep");
  }

  setEnableAutoBackup(newVal: boolean): void {
    this.db.set("system", newVal, "enableAutoBackup");
  }

  getEnableAutoBackup(): boolean {
    return this.db.get("system", "enableAutoBackup");
  }

  setAutoBackupInterval(newVal: number): void {
    this.db.set("system", newVal, "autoBackupInterval");
  }

  getAutoBackupInterval(): number {
    return this.db.get("system", "autoBackupInterval");
  }

  setAutoBackupsToKeep(newVal: number): void {
    this.db.set("system", newVal, "autoBackupsToKeep");
  }

  getAutoBackupsToKeep(): number {
    return this.db.get("system", "autoBackupsToKeep");
  }

  // Mangadex settings
  setMangaDexUsername(newUsername: string): void {
    this.db.set("mangaDex", newUsername, "username");
    if (!this.getFirstTimeSetupNeeded()) {
      this.setFirstTimeSetupNeeded(true);
    }
  }

  getMangaDexUsername(): string {
    return this.db.get("mangaDex", "username");
  }

  setMangaDexPassword(newPassword: string): void {
    this.db.set("mangaDex", newPassword, "password");
    if (!this.getFirstTimeSetupNeeded()) {
      this.setFirstTimeSetupNeeded(true);
    }
  }

  getMangaDexPassword(): string {
    return this.db.get("mangaDex", "password");
  }

  // First time setup needed
  private setFirstTimeSetupNeeded(newVal: boolean): void {
    this.db.set("firstTimeSetupNeeded", newVal);
  }

  getFirstTimeSetupNeeded(): boolean {
    return this.db.get("firstTimeSetupNeeded");
  }
}
