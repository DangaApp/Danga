const Field = require("../../models/discord/Field");
const Notification = require("./notification");
const settingsDB = require("../../providers/settings.database");

const { Webhook } = require("discord-webhook-node");

const discord = new Notification("discord");

discord.sendNotification = (message) => {
  const discordSettings = settingsDB.getDiscordNotificationSettings();
  const username = discordSettings.username == "" ? "Danga" : discordSettings.username;
  const webhook = discordSettings.webhook;
  const avatarURL = discordSettings.webhook;

  const hook = new Webhook(webhook);

  hook.setUsername(username);
  if (avatarURL != "") {
    hook.setAvatar(avatarURL);
  }

  hook.send(message);
};

// getFields() {
//   return [
//     new Field("Name", "The name of the notifier", "", true),
//     new Field("Webhook URL", "Discord Webhook URL", "", true),
//     new Field(
//       "Username",
//       "Username that will show in Discord when the notification is sent",
//       "Danga Notifications",
//       "Danga Notifications"
//     ),
//     new Field("Profile Picture", "The profile picture that will show in Discord when the notification is sent", ""),
//   ];
// }
