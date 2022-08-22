const authConfig = require("../../config/authentication.config.json");

class User {
  constructor(username, hashedPassword, permissions = []) {
    this.username = username;
    this.hashedPassword = hashedPassword;
    this.createDate = Date.now();

    this.permissions = [authConfig.ROLES.USER];
    this.permissions.concat(permissions);
  }
}

module.exports = User;
