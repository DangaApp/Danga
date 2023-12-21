import Field from "./Field";

export default abstract class Notification {
  constructor(public type: string, public name: string) {}

  abstract sendMessage(message: string): void;

  abstract getUIFields(): Array<Field>;

  test() {
    this.sendMessage("This is a test message");
  }

  get Name() {
    return this.name;
  }

  set Name(newName: string) {
    this.name = newName;
  }

  get Type() {
    return this.type;
  }

  set Type(newType: string) {
    this.type = newType;
  }
}
