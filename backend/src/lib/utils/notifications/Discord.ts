// TODO: Refactor

// import { Field } from "../../models/notifications/Field";
// import { Notification } from "./Notification";
// import * as settingsDB from "../../providers/settings.database";

// import { Webhook } from "discord-webhook-node";

// export class Discord extends Notification {
//   username: string = "";
//   webhook: string = "";
//   avatarURL: string = "";

//   constructor(info: any) {
//     super("Discord");
//     this.username = info?.username ?? "Danga";
//     this.webhook = info?.webhook || "";
//     this.avatarURL = info?.avatarURL || "";
//   }

//   sendNotification(message: string): void {
//     const discordSettings;
//     const username = discordSettings.username == "" ? "Danga" : discordSettings.username;
//     const webhook = discordSettings.webhook;
//     const avatarURL = discordSettings.webhook;

//     const hook = new Webhook(webhook);

//     hook.setUsername(username);
//     if (avatarURL != "") {
//       hook.setAvatar(avatarURL);
//     }

//     hook.send(message);
//   }

//   getUIFields(): Field[] {
//     return [
//       new Field("Name", "The name of the notifier", "", true),
//       new Field("Webhook URL", "Discord Webhook URL", "", true),
//       new Field(
//         "Username",
//         "Username that will show in Discord when the notification is sent",
//         "Danga Notifications",
//         false,
//         "Danga Notifications"
//       ),
//       new Field("Profile Picture", "The profile picture that will show in Discord when the notification is sent", ""),
//     ];
//   }
// }
