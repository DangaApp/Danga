import { LOG_LEVEL } from "stumper";
import { ArchiveFileEndings } from "../../models/db/settings";

// TODO: Move to own file or add file functionality to stumper
enum OUTPUT_TYPE {
  CONSOLE,
  FILE,
}

export interface IMediaManagementSettings {
  dirSaveFormat: string;
  fileSaveFormat: string;
  archiveFileEndings: ArchiveFileEndings;
}

export interface ISystemSettings {
  loggingType: OUTPUT_TYPE;
  loggingLevel: LOG_LEVEL;
  logsToKeep: number;
  enableAutoBackup: boolean;
  autoBackupInterval: number;
  autoBackupsToKeep: number;
}

export interface IMangaDexSettings {
  username: string;
  password: string;
}
