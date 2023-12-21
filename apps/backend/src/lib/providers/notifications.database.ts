import Database from "./database";
import { NOTIFICATION_TYPES } from "../utils/notifications";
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

  addNewNotification(notif: Notification): number | undefined {
    if (this.isNameExists(notif.name)) {
      return undefined;
    }
    const autonum = this.db.autonum;
    this.db.set(autonum, notif);
    return autonum;
  }

  removeNotification(key: number): boolean {
    if (this.db.has(key)) {
      this.db.delete(key);
      return true;
    }
    return false;
  }

  updateNotification(key: number, notif: Notification): boolean {
    if (this.db.has(key)) {
      this.db.update(key, notif);
      return true;
    }
    return false;
  }

  getAllNotifications(): Array<{ key: string | number; notification: Notification }> {
    const keys = Array.from(this.db).filter((val) => val[0] != "version");
    const out = [];
    if (keys && keys.length > 0) {
      for (let i = 0; i < keys.length; i++) {
        out.push({ key: keys[i][0], notification: keys[i][1] });
      }
    }
    return out;
  }

  isNameExists(notifName: string): boolean {
    const key = this.getKeyFromName(notifName);
    return key != undefined;
  }

  getKeyFromName(notifName: string): string | number | undefined {
    return this.db.findKey((val) => val.name == notifName);
  }

  getTypeFromKey(key: number): NOTIFICATION_TYPES {
    return this.db.get(key).type;
  }
}
