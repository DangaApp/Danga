import { Response, Request } from "express";

import SettingsDB from "../providers/settings.database";
import JsonResponse from "../models/JsonResponse";
import { Setting, SettingsValidationErrors, ArchiveFileEndings } from "../models/db/settings";
import { StringValidation, NumberValidation, EnumValidation } from "../validation/Validation";
import { IStringValidationOptions, INumberValidationOptions, IEnumValidationOptions } from "../interfaces/validation";
import { LOG_LEVEL } from "stumper";
import { getFieldsFromNotificationType, NOTIFICATION_TYPES, notificationTypeToObject } from "../utils/notifications";
import NotificationDB from "../providers/notifications.database";

// TODO: Move to own file or add file functionality to stumper
enum OUTPUT_TYPE {
  CONSOLE,
  FILE,
}

export function getMediaManagement(req: Request, res: Response) {
  const db = getDbInstance();

  const settings: Array<Setting> = [];
  const values = db.getMediaManagement();

  settings.push(new Setting("dirSaveFormat", values.dirSaveFormat));
  settings.push(new Setting("fileSaveFormat", values.fileSaveFormat));
  settings.push(new Setting("archiveFileEndings", values.archiveFileEndings));

  res.json(new JsonResponse(true, settings));
}

export function setMediaManagement(req: Request, res: Response) {
  const newSettings: Array<Setting> = req.body.settings;
  const validationErrors: Array<SettingsValidationErrors> = [];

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

  const settings: Array<Setting> = [];
  const values = db.getSystem();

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
  const validationErrors: Array<SettingsValidationErrors> = [];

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

export function getMangaDex(req: Request, res: Response) {
  const db = SettingsDB.getInstance();

  return res.json(new JsonResponse(true, db.getMangaDex));
}

export function setMangaDex(req: Request, res: Response) {
  const db = SettingsDB.getInstance();
  const { username, password } = req.body;

  if (username && password) {
    db.setMangaDexUsername(username);
    db.setMangaDexPassword(password);
    return res.json(new JsonResponse(true, "Credentials saved"));
  } else if (!username && password) {
    return res.status(400).json(new JsonResponse(false, "Missing username"));
  } else if (username && !password) {
    return res.status(400).json(new JsonResponse(false, "Missing password"));
  }
  return res.status(400).json(new JsonResponse(false, "Missing username and password"));
}

export function getNotificationTypes(req: Request, res: Response) {
  const types = Object.values(NOTIFICATION_TYPES);
  res.json(new JsonResponse(true, { types: types }));
}

export function getNotificationTypeFields(req: Request, res: Response) {
  const type = req.body.type;
  if (type) {
    const fields = getFieldsFromNotificationType(type);
    return res.json(new JsonResponse(true, { fields: fields }));
  }
  return res.status(400).json(new JsonResponse(false, "Body missing notification type"));
}

export function addNotification(req: Request, res: Response) {
  const type = req.body.type;
  const options = JSON.parse(req.body.options);
  if (type && options) {
    const notif = notificationTypeToObject(type, options);
    if (notif) {
      const db = NotificationDB.getInstance();
      const key = db.addNewNotification(notif);
      if (key) {
        return res.json(new JsonResponse(true, `Notification ${notif.name} added.`, { key: key }));
      }
      return res.status(400).json(new JsonResponse(false, `Notification name ${notif.name} already exists.`));
    }
    return res.status(400).json(new JsonResponse(false, "Invalid notification type"));
  }
  return res.status(400).json(new JsonResponse(false, "Body missing either the type or options."));
}

export function deleteNotification(req: Request, res: Response) {
  const key = req.body.key;
  if (key) {
    const db = NotificationDB.getInstance();
    const result = db.removeNotification(key);
    if (result) {
      return res.json(new JsonResponse(true, `Notification removed.`));
    }
    return res.status(400).json(new JsonResponse(false, `No notification with the key ${key} found`));
  }
  return res.status(400).json(new JsonResponse(false, "Body missing notification key"));
}

export function updateNotification(req: Request, res: Response) {
  const key = req.body.key;
  const options = JSON.parse(req.body.options);
  if (key && options) {
    const db = NotificationDB.getInstance();
    const type = db.getTypeFromKey(key);
    const notif = notificationTypeToObject(type, options);
    if (notif) {
      const result = db.updateNotification(key, notif);
      if (result) {
        return res.json(new JsonResponse(true, `Notification ${notif.name} updated.`));
      }
      return res.status(400).json(new JsonResponse(false, `Notification name ${notif.name} does not exist.`));
    }
    return res.status(400).json(new JsonResponse(false, "Invalid notification type"));
  }
  return res.status(400).json(new JsonResponse(false, "Body missing either the type or options."));
}

export function getNotifications(req: Request, res: Response) {
  const db = NotificationDB.getInstance();
  const notifications = db.getAllNotifications();
  res.json(new JsonResponse(true, notifications));
}

// Private functions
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
