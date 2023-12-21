import { INotificationOptions } from "../interfaces/notifications";

import Discord from "../models/notifications/Discord";
import Notification from "../models/notifications/Notification";
import Field from "../models/notifications/Field";

import NotificationDB from "../providers/notifications.database";

export enum NOTIFICATION_TYPES {
  DISCORD = "Discord",
}

export function notificationTypeToObject(
  type: NOTIFICATION_TYPES,
  options: INotificationOptions
): Notification | undefined {
  switch (type) {
    case NOTIFICATION_TYPES.DISCORD:
      return new Discord(options.name, options.webhookURL, options.username, options.avatarURL);
    default:
      return undefined;
  }
}

export function getFieldsFromNotificationType(type: NOTIFICATION_TYPES): Array<Field> | undefined {
  switch (type) {
    case NOTIFICATION_TYPES.DISCORD: {
      const notif = new Discord("", "", "", "");
      return notif.getUIFields();
    }
    default:
      return undefined;
  }
}

export function sendMessageToAll(message: string): void {
  const db = NotificationDB.getInstance();
  const notifs = db.getAllNotifications();
  notifs.forEach((notif) => {
    notif.notification.sendMessage(message);
  });
}
