import Enmap from "enmap";
import User from "../models/auth/User";

export default class UserDB {
  private static instance: UserDB;

  private db;

  private constructor() {
    this.db = new Enmap({ name: "users" });
  }

  static getInstance(): UserDB {
    if (!UserDB.instance) {
      UserDB.instance = new UserDB();
    }
    return UserDB.instance;
  }

  addUser(username: string, hashedPassword: string, permissions: Array<number> = []): boolean {
    if (!this.isUser(username)) {
      this.db.set(this.db.autonum, new User(username, hashedPassword, permissions));
      return true;
    }
    return false;
  }

  removeUser(username: string): boolean {
    const key = this.getKeyFromUsername(username);
    if (key) {
      this.db.delete(key);
      return true;
    }
    return false;
  }

  getUserByUsername(username: string): User | undefined {
    const key = this.getKeyFromUsername(username);
    if (key) {
      return this.db.get(key);
    }
    return undefined;
  }

  getUserById(id: string): User | undefined {
    const key = this.getKeyFromId(id);
    if (key) {
      return this.db.get(key);
    }
    return undefined;
  }

  isUser(username: string): boolean {
    if (this.getKeyFromUsername(username)) {
      return true;
    }
    return false;
  }

  addPermission(username: string): boolean {
    // TODO: Implement
    return false;
  }

  private getKeyFromUsername(username: string): string | number | undefined {
    return this.db.findKey("username", username);
  }

  private getKeyFromId(id: string): string | number | undefined {
    return this.db.findKey("id", id);
  }
}
