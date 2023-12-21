import Database from "../providers/database";

import User from "../models/db/User";
import * as authConfig from "../config/authentication.config.json";

import bcrypt from "bcrypt";

export default class UserDB extends Database {
  private static instance: UserDB;

  private constructor() {
    const convertToNewSchema = () => {};
    super("users", 1, convertToNewSchema);
    this.ensureDefaultUser();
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

  getUserByKey(key: string | number): User | undefined {
    return this.db.get(key);
  }

  isUser(username: string): boolean {
    if (this.getKeyFromUsername(username)) {
      return true;
    }
    return false;
  }

  changePermissions(username: string, newPermissions: Array<number>): boolean {
    const key = this.getKeyFromUsername(username);
    if (key) {
      this.db.update(key, { permissions: newPermissions });
      return true;
    }
    return false;
  }

  getKeyFromUsername(username: string): string | number | undefined {
    return this.db.findKey("username", username);
  }

  changePasswordByUsername(username: string, newPassword: string): boolean {
    const key = this.getKeyFromUsername(username);
    if (key) {
      this.db.update(key, { hashedPassword: newPassword });
      return true;
    }
    return false;
  }

  private async ensureDefaultUser() {
    if (this.db.count == 1) {
      this.addUser("admin", await bcrypt.hash("danga", 10), [authConfig.ROLES.ADMIN, authConfig.ROLES.USER]);
    }
  }
}
