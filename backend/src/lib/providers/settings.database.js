// TODO: Convert to TS
// TODO: Look into possibly switching to mongo or another database

const Enmap = require("enmap");

const db = new Enmap({
  name: "settings",
  autoEnsure: {
    mediaManagement: {
      saveFormat: null,
    },
    notifications: {
      discord: {
        enabled: false,
        username: "",
        webhook: "",
        avatarURL: "",
      },
    },
    system: {
      loggingLevel: "DEBUG",
      logsToKeep: 5,
      enableAutoBackup: true,
      autoBackupInterval: 7,
      autoBackupsToKeep: 5,
    },
  },
});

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

/* -------------------------------------------------------------------------- */
/*                                Notifications                               */
/* -------------------------------------------------------------------------- */
const getDiscordNotificationSettings = () => {
  return db.get("notifications", "discord");
};

const updateDiscordNotificationSettings = (newSettings) => {
  db.update("notifications", { discord: newSettings });
};

module.exports = {};
