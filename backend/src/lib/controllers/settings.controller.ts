import { Response, Request } from "express";

import SettingsDB from "../providers/settings.database";
import JsonResponse from "../models/JsonResponse";
import { Setting, SettingsValidationErrors, ArchiveFileEndings } from "../models/db/settings";
import { StringValidation, NumberValidation, EnumValidation } from "../validation/Validation";
import { IStringValidationOptions, INumberValidationOptions, IEnumValidationOptions } from "../interfaces/validation";
import { LOG_LEVEL, OUTPUT_TYPE } from "../utils/Logger";

export function getMediaManagement(req: Request, res: Response) {
  const db = getDbInstance();

  let settings: Array<Setting> = [];
  let values = db.getMediaManagement();

  settings.push(new Setting("dirSaveFormat", values.dirSaveFormat));
  settings.push(new Setting("fileSaveFormat", values.fileSaveFormat));
  settings.push(new Setting("archiveFileEndings", values.archiveFileEndings));

  res.json(new JsonResponse(true, settings));
}

export function setMediaManagement(req: Request, res: Response) {
  const newSettings: Array<Setting> = req.body;
  let validationErrors: Array<SettingsValidationErrors> = [];

  const db = getDbInstance();

  newSettings.forEach((setting) => {
    let errors;
    switch (setting.name) {
      case "dirSaveFormat":
        errors = stringValidate({ minimumLength: 1, maximumLength: 100 }, setting);
        if (errors.errors.length > 0) {
          validationErrors.push(errors);
        } else {
          db.setDirectorySaveFormat(setting.value);
        }
        break;
      case "fileSaveFormat":
        errors = stringValidate({ minimumLength: 1, maximumLength: 100 }, setting);
        if (errors.errors.length > 0) {
          validationErrors.push(errors);
        } else {
          db.setFileSaveFormat(setting.value);
        }
        break;
      case "archiveFileEndings":
        errors = enumValidate({ enum: ArchiveFileEndings }, setting);
        if (errors.errors.length > 0) {
          validationErrors.push(errors);
        } else {
          db.setArchiveFileEndings(setting.value);
        }
        break;
    }
  });

  if (validationErrors.length > 0) {
    return res.status(400).json(new JsonResponse(false, validationErrors));
  }
  return res.json(new JsonResponse(true, "Settings set"));
}

export function getSystem(req: Request, res: Response) {
  const db = getDbInstance();

  let settings: Array<Setting> = [];
  let values = db.getSystem();

  settings.push(new Setting("loggingType", values.loggingType));
  settings.push(new Setting("loggingLevel", values.loggingLevel));
  settings.push(new Setting("logsToKeep", values.logsToKeep));
  settings.push(new Setting("enableAutoBackup", values.enableAutoBackup));
  settings.push(new Setting("autoBackupInterval", values.autoBackupInterval));
  settings.push(new Setting("autoBackupsToKeep", values.autoBackupsToKeep));

  res.json(new JsonResponse(true, settings));
}

export function setSystem(req: Request, res: Response) {
  const newSettings: Array<Setting> = req.body;
  let validationErrors: Array<SettingsValidationErrors> = [];

  const db = getDbInstance();

  newSettings.forEach((setting) => {
    let errors;
    switch (setting.name) {
      case "loggingType":
        errors = enumValidate({ enum: OUTPUT_TYPE }, setting);
        if (errors.errors.length > 0) {
          validationErrors.push(errors);
        } else {
          db.setLoggingType(setting.value);
        }
        break;
      case "loggingLevel":
        errors = enumValidate({ enum: LOG_LEVEL }, setting);
        if (errors.errors.length > 0) {
          validationErrors.push(errors);
        } else {
          db.setLogLevel(setting.value);
        }
        break;
      case "logsToKeep":
        errors = numberValidate({ minValue: 1, maxValue: 50, wholeNumber: true }, setting);
        if (errors.errors.length > 0) {
          validationErrors.push(errors);
        } else {
          db.setLogsToKeep(setting.value);
        }
        break;
      case "enableAutoBackup":
        db.setEnableAutoBackup(setting.value);
        break;
      case "autoBackupInterval":
        errors = numberValidate({ minValue: 1, maxValue: 31, wholeNumber: true }, setting);
        if (errors.errors.length > 0) {
          validationErrors.push(errors);
        } else {
          db.setAutoBackupInterval(setting.value);
        }
        break;
      case "autoBackupsToKeep":
        errors = numberValidate({ minValue: 1, maxValue: 10, wholeNumber: true }, setting);
        if (errors.errors.length > 0) {
          validationErrors.push(errors);
        } else {
          db.setAutoBackupsToKeep(setting.value);
        }
        break;
    }
  });

  if (validationErrors.length > 0) {
    return res.status(400).json(new JsonResponse(false, validationErrors));
  }
  return res.json(new JsonResponse(true, "Settings set"));
}

function getDbInstance(): SettingsDB {
  return SettingsDB.getInstance();
}

function stringValidate(options: IStringValidationOptions, setting: Setting): SettingsValidationErrors {
  return new SettingsValidationErrors(setting.name, new StringValidation(options).validate(setting.value));
}

function numberValidate(options: INumberValidationOptions, setting: Setting): SettingsValidationErrors {
  return new SettingsValidationErrors(setting.name, new NumberValidation(options).validate(setting.value));
}

function enumValidate(options: IEnumValidationOptions, setting: Setting): SettingsValidationErrors {
  return new SettingsValidationErrors(setting.name, new EnumValidation(options).validate(setting.value));
}
