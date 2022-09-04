import fs from "fs";
import archiver from "archiver";
import path from "path";

import { Logger } from "./Logger";

export default abstract class Files {
  /**
   * Create a directory
   *
   * @param dirPath - The path of the directory to be created
   */
  static createDirectory(dirPath: string): void {
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
  }

  /**
   * Deletes a directory
   *
   * @param dirPath - The path of the directory to be deleted
   * @param reason - The reason for deleting the directory
   */
  static deleteDirectory(dirPath: string, reason: string): void {
    Logger.info(`Deleting directory: ${dirPath}. Reason: ${reason}`);
    try {
      fs.rmdirSync(dirPath, { recursive: true });
    } catch (err) {
      if (err instanceof Error) {
        Logger.error(`${err.name}: ${err.message}`, "deleteDirectory");
      } else {
        Logger.error(`Tried deleting directory: ${dirPath}. Reason: ${reason}`, "deleteDirectory");
      }
    }
  }

  /**
   * Zips up a directory
   *
   * @param inPath - The path of the directory to be zipped
   * @param outDir - The path of where the zip will be saved. Does not include the filename
   * @param archiveName - The name of the file that the zip will be saved to. Needs to include the filename
   * @returns The path to where the zip is stored
   */
  static zipDirectory(inPath: string, outDir: string, archiveName: string): Promise<string> {
    return new Promise<string>((resolve, reject) => {
      const output = fs.createWriteStream(`${outDir}/${archiveName}`);
      const archive = archiver("zip", { zlib: { level: 9 } });

      output.on("close", () => {
        Logger.info(`${inPath} is zipped to ${outDir}/${archiveName}`);
        resolve(`${outDir}/${archiveName}`);
      });

      archive.on("warning", (err) => {
        reject(err);
        if (err.code == "ENOENT") {
          Logger.warning(`Issue zipping directory ${inPath}: ${err.message}`, "Archiver");
        } else {
          throw err;
        }
      });

      archive.on("error", (err) => {
        reject(err);
        throw err;
      });

      // Perform the archive
      archive.pipe(output);
      archive.directory(inPath, false);
      archive.finalize();
    });
  }

  /**
   * Delete a file
   *
   * @param filePath - The path of the file to be deleted
   * @param reason - The reason that the file is to be deleted
   */
  static deleteFile(filePath: string, reason: string): void {
    Logger.info(`Deleting file: ${path}. Reason: ${reason}`);
    try {
      fs.unlinkSync(filePath);
    } catch (err) {
      if (err instanceof Error) {
        Logger.error(`${err.name}: ${err.message}`, "deleteFile");
      } else {
        Logger.error(`Tried deleting file: ${filePath}. Reason: ${reason}`, "deleteFile");
      }
    }
  }

  /**
   * Moves a file
   *
   * @param srcPath - The source path of the file to be moved
   * @param destPath - The destination path of the file being moved
   */
  static moveFile(srcPath: string, destPath: string): void {
    Logger.info(`Moving file: ${srcPath} to ${destPath}`, "moveFile");
    try {
      fs.renameSync(srcPath, destPath);
    } catch (err) {
      if (err instanceof Error) {
        Logger.error(`${err.name}: ${err.message}`, "moveFile");
      } else {
        Logger.error(`Failed moving ${srcPath} to ${destPath}`, "moveFile");
      }
    }
  }

  /**
   * Copies a file
   *
   * @param srcPath - The source path of the file to be copied
   * @param destPath - The destination path of the file being copied
   */
  static copyFile(srcPath: string, destPath: string): void {
    Logger.info(`Copying ${srcPath} to ${destPath}`, "copyFile");
    try {
      fs.copyFileSync(srcPath, destPath, fs.constants.COPYFILE_EXCL);
    } catch (err) {
      if (err instanceof Error) {
        Logger.error(`${err.name}: ${err.message}`, "copyFile");
      } else {
        Logger.error(`Failed copying ${srcPath} to ${destPath}`, "copyFile");
      }
    }
  }
}
