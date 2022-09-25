import Database from "./database";
import { NOTIFICATION_TYPES, notificationTypeToObject } from "../models/notifications/notifications";
import Notification from "../models/notifications/Notification";

export default class NotificationDB extends Database {
  private static instance: NotificationDB;
  private constructor() {
    const convertToNewSchema = () => {};
    super("notifications", 1, convertToNewSchema);
  }

  static getInstance(): NotificationDB {
    if (!NotificationDB.instance) {
      NotificationDB.instance = new NotificationDB();
    }
    return NotificationDB.instance;
  }

  addNewNotification(notif: Notification): boolean {
    if (this.isNameExists(notif.name)) {
      return false;
    }
    this.db.set(this.db.autonum, notif);
    return true;
  }

  removeNotification(notifName: string): boolean {
    if (this.isNameExists(notifName)) {
      const key = this.getKeyFromName(notifName);
      if (key) {
        this.db.delete(key);
        return true;
      }
    }
    return false;
  }

  updateNotification(notif: Notification): boolean {
    if (this.isNameExists(notif.name)) {
      const key = this.getKeyFromName(notif.name);
      if (key) {
        this.db.update(key, notif);
        return true;
      }
    }
    return false;
  }

  isNameExists(notifName: string): boolean {
    const key = this.getKeyFromName(notifName);
    return key != undefined;
  }

  getKeyFromName(notifName: string): string | number | undefined {
    return this.db.findKey((val) => val.name == notifName);
  }
}
