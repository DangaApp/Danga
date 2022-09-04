import Enmap from "enmap";
import User from "../models/auth/User";

export default abstract class UserDB {
  private static db = new Enmap({ name: "users" });

  static addUser(username: string, hashedPassword: string, permissions: Array<number> = []): boolean {
    if (!this.isUser(username)) {
      this.db.set(this.db.autonum, new User(username, hashedPassword, permissions));
      return true;
    }
    return false;
  }

  static removeUser(username: string): boolean {
    const key = this.getKeyFromUsername(username);
    if (key) {
      this.db.delete(key);
      return true;
    }
    return false;
  }

  static getUser(username: string): User | undefined {
    const key = this.getKeyFromUsername(username);
    if (key) {
      return this.db.get(key);
    }
    return undefined;
  }

  static isUser(username: string): boolean {
    if (this.getKeyFromUsername(username)) {
      return true;
    }
    return false;
  }

  static addPermission(username: string): boolean {
    // TODO: Implement
    return false;
  }

  private static getKeyFromUsername(username: string): string | number | undefined {
    return this.db.findKey("username", username);
  }
}
