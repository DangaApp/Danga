import * as authConfig from "../../config/authentication.config.json";
import { IUser } from "../../interfaces/db/user";

export default class User implements IUser {
  permissions: Array<number>;
  creationDate: number;

  constructor(public id: string, public username: string, public hashedPassword: string, permissions: Array<number> = []) {
    this.creationDate = Date.now();

    this.permissions = [authConfig.ROLES.USER];
    this.permissions.concat(permissions);
  }
}
