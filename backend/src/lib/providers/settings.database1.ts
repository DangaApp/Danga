import Enmap from "enmap";

export abstract class SettingsDB {
  static db = new Enmap({
    name: "settings",
    ensureProps: true, 
  });

  constructor() {
    SettingsDB.db.ensure({
      mediaManagement: {
        saveFormat: "",
      },
      system: {
        loggingLevel: "DEBUG",
        logsToKeep: 5,
        enableAutoBackup: true,
        autoBackupInterval: 7,
        autoBackupsToKeep: 5,
      },
    },)
  }
}

/* -------------------------------------------------------------------------- */
/*                                 Categories                                 */
/* -------------------------------------------------------------------------- */
const getMediaManagement = () => {
  return db.get("mediaManagement");
};

const getNotifications = () => {
  return db.get("notifications");
};

const getSystem = () => {
  return db.get("system");
};

/* -------------------------------------------------------------------------- */
/*                              Media Management                              */
/* -------------------------------------------------------------------------- */
// Save Format
const setSaveFormat = (newVal) => {
  db.set("mediaManagement", newVal, "saveFormat");
};

const getSaveFormat = () => {
  return db.get("mediaManagement", "saveFormat");
};

module.exports = {};
