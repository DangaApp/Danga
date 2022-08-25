import { Logger } from "../logger";

import fs from "fs";
import archiver from "archiver";

// TODO: Fill out methods
export abstract class Files {
  static createDirectory(path: string, dirName: string): void {
    if (!fs.existsSync(path)) {
      fs.mkdirSync(path, { recursive: true });
    }
  }

  static deleteDirectory(path: string, reason: string): void {
    Logger.info(`Deleting directory: ${path}. Reason: ${reason}`);
  }

  static zipDirectory(path: string, archiveDir: string, archiveName: string): void {}

  static deleteFile(path: string, reason: string): void {
    Logger.info(`Deleting file: ${path}. Reason: ${reason}`);
  }

  static moveFile(srcPath: string, destPath: string): void {}

  static copyFile(srcPath: string, destPath: string): void {}
}
