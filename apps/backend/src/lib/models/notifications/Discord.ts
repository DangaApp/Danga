import axios from "axios";

import Notification from "./Notification";
import Stumper from "stumper";
import Field from "./Field";

export default class Discord extends Notification {
  private enabled: boolean;
  constructor(name: string, private webhookURL: string, private username: string, private avatarURL: string) {
    super("Discord", name);
    this.enabled = true;
  }

  sendMessage(message: string): void {
    const params = {
      username: this.username,
      avatar_url: this.avatarURL,
      content: message,
    };

    axios
      .post(this.webhookURL, JSON.stringify(params), { headers: { "content-type": "application/json" } })
      .then((res) => {
        Stumper.info(res, "Discord Notification");
      });
  }

  getUIFields(): Array<Field> {
    const fields: Array<Field> = [];
    fields.push(new Field("name", "Name", "The name of the notification", "", true, "Discord"));
    fields.push(new Field("webhookURL", "Webhook URL", "The webhook url to be used", "", true));
    fields.push(
      new Field(
        "username",
        "Username",
        "The username that will appear in Discord when messages are sent over the webhook",
        "",
        false,
        "Danga"
      )
    );
    // TODO: Replace TBD with a URL to the danga logo
    fields.push(
      new Field(
        "avatarURL",
        "Avatar URL",
        "The URL of the avatar image to be used when sending messages over the webhook",
        "",
        false,
        "TBD"
      )
    );
    return fields;
  }

  get WebHookURL() {
    return this.webhookURL;
  }

  set WebHookURL(newUrl: string) {
    this.webhookURL = newUrl;
  }

  get Username() {
    return this.username;
  }

  set Username(newUsername: string) {
    this.username = newUsername;
  }

  get AvatarURL() {
    return this.avatarURL;
  }

  set AvatarURL(newUrl: string) {
    this.avatarURL = newUrl;
  }

  get Enabled() {
    return this.enabled;
  }

  set Enabled(newEnabled: boolean) {
    this.enabled = newEnabled;
  }
}
