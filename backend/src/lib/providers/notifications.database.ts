// TODO: Refactor
// import Enmap from "enmap";

// import { Notification } from "../utils/notifications/Notification";
// import { NOTIFICATION_TYPE } from "../utils/notifications/notifications";
// import { NotificationDBSettings, NotificationSettings } from "../models/notifications/NotifcationSettings";

// export abstract class NotificationsDB {
//   static db = new Enmap({ name: "notifications" });

//   static add(name: string, type: NOTIFICATION_TYPE, enabled: boolean, settings: NotificationSettings) {
//     let val = new NotificationDBSettings(name, type, enabled, settings);
//     let id = this.db.autonum;

//     this.db.set(id, val);

//     return id;
//   }

//   static delete(key: number): boolean {
//     if (this.keyExists(key)) {
//       this.db.delete(key);
//       return true;
//     }
//     return false;
//   }

//   static getByKey(key: number): NotificationDBSettings {
//     return this.db.get(key);
//   }

//   static setEnabled(key: number, newVal: boolean): boolean {
//     if (this.keyExists(key)) {
//       this.db.set(key, newVal, "enabled");
//       return true;
//     }
//     return false;
//   }

//   static updateSettings(key: number, newSettings: NotificationSettings): boolean {
//     if (this.keyExists(key)) {
//       this.db.update(key, { settings: newSettings });
//       return true;
//     }

//     return false;
//   }

//   private static keyExists(key: number) {
//     return this.db.has(key);
//   }
// }
