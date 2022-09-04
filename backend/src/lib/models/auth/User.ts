import * as authConfig from "../../config/authentication.config.json";
import { IUser } from "../../interfaces/db/user";

export default class User implements IUser {
  permissions: Array<number>;
  creationDate: number;

  constructor(public username: string, public hashedPassword: string, permissions: Array<number> = []) {
    this.username = username;
    this.hashedPassword = hashedPassword;
    this.creationDate = Date.now();

    this.permissions = [authConfig.ROLES.USER];
    this.permissions.concat(permissions);
  }
}
