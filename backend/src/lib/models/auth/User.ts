import * as authConfig from "../../config/authentication.config.json";

export class User {
  permissions: Array<number>;
  createDate: number;

  constructor(public username: string, public hashedPassword: string, permissions: Array<number> = []) {
    this.username = username;
    this.hashedPassword = hashedPassword;
    this.createDate = Date.now();

    this.permissions = [authConfig.ROLES.USER];
    this.permissions.concat(permissions);
  }
}
