import fs from "fs";
import archiver from "archiver";
import path from "path";
import unzip from "unzipper";

import Stumper from "stumper";
import File from "../models/File";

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
    Stumper.info(`Deleting directory: ${dirPath}. Reason: ${reason}`);
    try {
      fs.rmSync(path.join(dirPath, ".."), { recursive: true });
    } catch (err) {
      if (err instanceof Error) {
        Stumper.error(`${err.name}: ${err.message}`, "deleteDirectory");
      } else {
        Stumper.error(`Tried deleting directory: ${dirPath}. Reason: ${reason}`, "deleteDirectory");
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
        Stumper.info(`${inPath} is zipped to ${outDir}/${archiveName}`);
        resolve(`${outDir}/${archiveName}`);
      });

      archive.on("warning", (err) => {
        reject(err);
        Stumper.warning(`Issue zipping directory ${inPath}: ${err.message}`, "Archiver");
      });

      archive.on("error", (err) => {
        reject(err);
        Stumper.error(`Issue zipping directory ${inPath}: ${err.message}`, "Archiver");
      });

      // Perform the archive
      archive.pipe(output);
      archive.directory(inPath, false);
      archive.finalize();
    });
  }

  /**
   * Unzips a zip file
   *
   * @param zipPath - The directory of the zip file
   * @param destDir - The directory where the file will be unzipped to
   */
  static unzip(zipPath: string, destDir: string): void {
    fs.createReadStream(zipPath).pipe(unzip.Extract({ path: destDir }));
  }

  /**
   * Delete a file
   *
   * @param filePath - The path of the file to be deleted
   * @param reason - The reason that the file is to be deleted
   */
  static deleteFile(filePath: string, reason: string): void {
    Stumper.info(`Deleting file: ${path}. Reason: ${reason}`);
    try {
      fs.unlinkSync(filePath);
    } catch (err) {
      if (err instanceof Error) {
        Stumper.error(`${err.name}: ${err.message}`, "deleteFile");
      } else {
        Stumper.error(`Tried deleting file: ${filePath}. Reason: ${reason}`, "deleteFile");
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
    Stumper.info(`Moving file: ${srcPath} to ${destPath}`, "moveFile");
    try {
      fs.renameSync(srcPath, destPath);
    } catch (err) {
      if (err instanceof Error) {
        Stumper.error(`${err.name}: ${err.message}`, "moveFile");
      } else {
        Stumper.error(`Failed moving ${srcPath} to ${destPath}`, "moveFile");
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
    Stumper.info(`Copying ${srcPath} to ${destPath}`, "copyFile");
    try {
      fs.copyFileSync(srcPath, destPath, fs.constants.COPYFILE_EXCL);
    } catch (err) {
      if (err instanceof Error) {
        Stumper.error(`${err.name}: ${err.message}`, "copyFile");
      } else {
        Stumper.error(`Failed copying ${srcPath} to ${destPath}`, "copyFile");
      }
    }
  }

  /**
   * Writes a string to a specified file
   *
   * @param str - The strin gto be written to the file
   * @param path - The path of the file to write the string to
   * @param overwrite Whether or not the file should be overwritten to. Defaults to false. When false the contents are appended
   */
  static writeStringToFile(str: string, filePath: string, overwrite = false): void {
    let mode = "a";
    if (overwrite) {
      mode = "w";
    }
    fs.writeFileSync(filePath, str, { mode: mode });
  }

  /**
   * Reads the contents of a file
   *
   * @param filePath - The path of the file to read the contents of
   * @returns - A string containing the contents of the file
   */
  static readStringFromFile(filePath: string): string {
    return fs.readFileSync(filePath).toString();
  }

  /**
   * Gets the contents of a directory
   *
   * @param dir - The path of the directory to get the contents of
   * @param includeDirs - Whether or not to include other directories in the results. Defaults to false.
   * @returns - An array of the contents in the directory
   */
  static getFilesInDir(dir: string, includeDirs = false): Array<fs.Dirent> {
    const contents = fs.readdirSync(dir, { withFileTypes: true });

    if (!includeDirs) {
      return contents.filter((file) => file.isFile() == true);
    }
    return contents;
  }

  static getAllFilesRecursive(dir: string): Array<File> {
    const files: Array<File> = [];

    const contents = this.getFilesInDir(dir, true);
    for (let i = 0; i < contents.length; i++) {
      if (contents[i].isDirectory()) {
        const f = this.getAllFilesRecursive(path.join(dir, contents[i].name));
        files.push(...f);
      } else if (contents[i].isFile()) {
        files.push(new File(dir, contents[i].name));
      }
    }
    return files;
  }
}
