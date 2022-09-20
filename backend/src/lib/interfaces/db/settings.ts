import { LOG_LEVEL, OUTPUT_TYPE } from "../../utils/Logger";
import { ArchiveFileEndings } from "../../models/db/settings";

export interface IMediaManagement {
  dirSaveFormat: string;
  fileSaveFormat: string;
  archiveFileEndings: ArchiveFileEndings;
}

export interface ISystem {
  loggingType: OUTPUT_TYPE;
  loggingLevel: LOG_LEVEL;
  logsToKeep: number;
  enableAutoBackup: boolean;
  autoBackupInterval: number;
  autoBackupsToKeep: number;
}
