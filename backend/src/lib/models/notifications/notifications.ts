import { INotificationOptions } from "../../interfaces/notifications";

import Discord from "./Discord";
import Notification from "./Notification";
import Field from "./Field";

import { InvalidNotificationTypesException } from "../../exceptions/GeneralExceptions";

export enum NOTIFICATION_TYPES {
  DISCORD = "Discord",
}

export function notificationTypeToObject(type: NOTIFICATION_TYPES, options: INotificationOptions): Notification {
  switch (type) {
    case NOTIFICATION_TYPES.DISCORD:
      return new Discord(options.name, options.webhookURL, options.username, options.avatarURL);
    default:
      throw new InvalidNotificationTypesException();
  }
}

export function getFieldsFromNotificationType(type: NOTIFICATION_TYPES): Array<Field> {
  switch (type) {
    case NOTIFICATION_TYPES.DISCORD:
      let notif = new Discord("", "", "", "");
      return notif.getUIFields();
    default:
      throw new InvalidNotificationTypesException();
  }
}
