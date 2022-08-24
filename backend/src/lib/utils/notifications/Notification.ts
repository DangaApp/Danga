import { Field } from "../../models/notifcation/Field";

export abstract class Notification {
  enabled: boolean = false;

  constructor(public name: string) {}

  abstract sendNotification(message: string): void;

  abstract getUIFields(): Array<Field>;

  sendTestNotifcation(): void {
    this.sendNotification("This is a test Danga notification!");
  }

  set Enabled(newVal: boolean) {
    this.enabled = newVal;
  }

  get Enabled() {
    return this.enabled;
  }
}
