import { LOG_LEVEL } from "../../utils/Logger";

export interface IMediaManagement {
  saveFormat: string;
}

export interface ISystem {
  loggingLevel: LOG_LEVEL;
  logsToKeep: number;
  enableAutoBackup: boolean;
  autoBackupInterval: number;
  autoBackupsToKeep: number;
}
