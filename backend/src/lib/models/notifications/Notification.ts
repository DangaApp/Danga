export default abstract class Notification {
  constructor(protected type: string) {}

  abstract sendMessage(message: string): void;
}
