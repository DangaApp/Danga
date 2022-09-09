import e from "express";
import * as authConfig from "../../config/authentication.config.json";
import { IUser } from "../../interfaces/db/user";

export default class User implements IUser {
  permissions: Array<number>;
  creationDate: number;

  constructor(public username: string, public hashedPassword: string, permissions: Array<number> = []) {
    this.creationDate = Date.now();

    if (permissions.length == 0) {
      this.permissions = [authConfig.ROLES.USER];
    } else {
      this.permissions = permissions;
    }
  }
}
