// TODO: Convert to TS
// TODO: Look into possibly switching to mongo or another database

const Enmap = require("enmap");

const db = new Enmap({ name: "users" });

const User = require("../models/User");

// Setters
const addUser = (username, hashedPassword) => {
  if (!isUser(username)) {
    db.set(db.autonum, new User(username, hashedPassword));
    return true;
  }
  return false;
};

const removeUser = (username) => {
  const key = getKeyFromUsername(username);
  if (key != null) {
    db.delete(key);
    return true;
  }
  return false;
};

const addPermission = (username, permission) => {
  const key = getKeyFromUsername(username);
};

// Getters
const getUser = (username) => {
  const key = getKeyFromUsername(username);
  if (key != null) {
    return db.get(key);
  }
  return null;
};

// Exists
const isUser = (username) => {
  const key = getKeyFromUsername(username);
  if (key != null) {
    return key != null;
  }
};

// Private functions
const getKeyFromUsername = (username) => {
  return db.findKey("username", username);
};

module.exports = {
  addUser,
  removeUser,
  isUser,
  getUser,
};
