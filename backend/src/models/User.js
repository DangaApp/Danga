class User {
  constructor(username, hashedPassword, permissions = []) {
    this.username = username;
    this.hashedPassword = hashedPassword;
    this.createDate = Date.now();
    this.permissions = permissions;
  }
}

module.exports = User;
