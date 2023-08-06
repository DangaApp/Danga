import { LOG_LEVEL, OUTPUT_TYPE } from "../../utils/Logger";
import { ArchiveFileEndings } from "../../models/db/settings";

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
