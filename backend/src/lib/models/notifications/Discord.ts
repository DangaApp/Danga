import fetch from "node-fetch";

import Notification from "./Notification";
import { Logger } from "../../utils/Logger";

export default class Discord extends Notification {
  private enabled: boolean;
  constructor(private name: string, private webhookURL: string, private username: string, private avatarURL: string) {
    super("Discord");
    this.enabled = true;
  }

  sendMessage(message: string): void {
    let params = {
      username: this.username,
      avatar_url: this.avatarURL,
      content: message,
    };

    fetch(this.webhookURL, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(params),
    }).then((res) => {
      Logger.info(res, `Discord notification: ${this.name}`);
    });
  }

  get Name() {
    return this.name;
  }

  set Name(newName: string) {
    this.name = newName;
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
