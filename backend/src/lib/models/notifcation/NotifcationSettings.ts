import { NOTIFICATION_TYPE } from "../../utils/notifications/notifications";

export class NotificationDBSettings {
  constructor(
    public name: string,
    public type: NOTIFICATION_TYPE,
    public enabled: boolean,
    public settings: NotificationSettings
  ) {}
}

export interface NotificationSettings {
  [setting: string]: string;
}
