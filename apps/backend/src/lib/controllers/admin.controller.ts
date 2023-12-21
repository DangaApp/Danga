import { Response, Request } from "express";
import path from "path";
import fs from "fs";

import Version from "../utils/Version";
import JsonResponse from "../models/JsonResponse";
import NamingFormatTypes from "../utils/namingFormat/NamingFormatTypes";
import { TRANSACTION_STATUS } from "../interfaces/transactionID";
import { backupSpecificDBs } from "../utils/backupRestore/Backup";
import { restore } from "../utils/backupRestore/Restore";
import { BackupRestoreTransactionIDs, BACKUPABLE_DBS } from "../utils/backupRestore/common";
import Files from "../utils/Files";
import SettingsDB from "../providers/settings.database";

/**
 * Controller for getting the current version of the backend.
 * @param req - The http request
 * @param res - The http response
 */
export function getVersion(req: Request, res: Response) {
  const version = Version.getCurrentVersion();
  res.json(new JsonResponse(true, { version: version }));
}

/**
 * Controller for getting the newest available backend version.
 * @param req - The http request
 * @param res - The http response
 */
export function getAvailableBackendVersion(req: Request, res: Response) {
  const newVersion = Version.checkAvailableBackendVersion();
  res.json(new JsonResponse(true, { newBackendVersion: newVersion }));
}

/**
 * Controller for getting the newest available frontend version.
 * @param req - The http request
 * @param res - The http response
 */
export function getAvailableFrontendVersion(req: Request, res: Response) {
  const newVersion = Version.checkAvailableFrontendVersion();
  res.json(new JsonResponse(true, { newFrontendVersion: newVersion }));
}

export function tailLog(req: Request, res: Response) {
  const logFile = "/logs/danga.log";
  const fileStream = fs.createReadStream(logFile);
  fileStream.pipe(res);
}

export function downloadLog(req: Request, res: Response) {
  let logFilename: string = req.body.filename;
  if (!logFilename) {
    logFilename = "danga.log";
  }

  if (
    Files.getFilesInDir("/logs", false)
      .map((file) => file.name)
      .includes(logFilename)
  ) {
    return res.download(path.join("/logs", logFilename));
  }
  return res.status(400).json(new JsonResponse(false, `Log file with name: ${logFilename} does not exist`));
}

export function getLogFilenames(req: Request, res: Response) {
  const files = Files.getFilesInDir("/logs", false).map((file) => file.name);
  res.json(new JsonResponse(true, files));
}

export function getNamingFormatTypes(req: Request, res: Response) {
  const namingFormatTypes = NamingFormatTypes.getInstance();
  const types = namingFormatTypes.Types;
  res.json(new JsonResponse(true, types));
}

export function getBackupableDBs(req: Request, res: Response) {
  const dbs = Object.values(BACKUPABLE_DBS);
  res.json(new JsonResponse(true, dbs));
}

export function backupDBs(req: Request, res: Response) {
  const dbNames = req.body.dbNames;
  if (Array.isArray(dbNames) && dbNames.every((val) => typeof val == "string")) {
    const id = backupSpecificDBs(dbNames.toString());
    res.json(new JsonResponse(true, { id: id }));
  } else {
    res.status(400).json(new JsonResponse(false, "Invalid body format"));
  }
}

export function restoreDBs(req: Request, res: Response) {
  if (!req.files) {
    return res.status(400).json(new JsonResponse(false, "Missing file to restore"));
  }

  const restoreFile = req.files.restoreFile;
  if (restoreFile && !Array.isArray(restoreFile)) {
    const uploadsLoc = "/tmp/uploads";
    Files.createDirectory(uploadsLoc);
    const fileLoc = path.join(uploadsLoc, restoreFile.name);
    restoreFile.mv(fileLoc);
    const id = restore(fileLoc);
    return res.json(new JsonResponse(true, { id: id }));
  } else {
    return res.status(400).json(new JsonResponse(false, "Missing file to restore"));
  }
}

export function checkTransId(req: Request, res: Response) {
  const id = req.body.id;
  if (id) {
    const transIds = BackupRestoreTransactionIDs.getInstance();
    const status = transIds.getIdStatus(id);
    if (status) {
      if (status == TRANSACTION_STATUS.COMPLETE) {
        return res.json(new JsonResponse(true, "Complete"));
      }
      return res.json(new JsonResponse(true, "Running"));
    }
    return res.status(400).json(new JsonResponse(false, "There is no transaction with that ID"));
  } else {
    return res.status(400).json(new JsonResponse(false, "Missing id in body"));
  }
}

export function checkFirstTimeLogin(req: Request, res: Response) {
  const db = SettingsDB.getInstance();
  return res.json(new JsonResponse(true, db.getFirstTimeSetupNeeded()));
}
