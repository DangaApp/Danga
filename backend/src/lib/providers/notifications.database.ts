import Database from "./database";
import { NOTIFICATION_TYPES } from "../models/notifications/notifications";
import Discord from "../models/notifications/Discord";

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

  // addNewNotification(type: NOTIFICATION_TYPES) {
  //   let newNotification;
  //   if (type == NOTIFICATION_TYPES.DISCORD) {
  //     newNotification = new Discord();
  //   }
  // }
}
