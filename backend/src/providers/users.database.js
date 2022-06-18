const Enmap = require("enmap");

const db = new Enmap({ name: "users" });

const User = require("../models/User");

// Setters
const addUser = (username, hashedPassword) => {
  if (!isUser(username)) {
    db.set(db.autoum, new User(username, hashedPassword));
    return true;
  }
  return false;
};

const removeUser = (username) => {
  let key = db.findKey("username", username);
  if (key != null) {
    db.delete(key);
    return true;
  }
  return false;
};

// Getters
const getUser = (username) => {
  let key = db.findKey("username", username);
  if (key != null) {
    return db.get(key);
  }
  return null;
};

// Exists
const isUser = (username) => {
  let key = db.findKey("username", username);
  return key != null;
};

module.exports = {
  addUser,
  removeUser,
  isUser,
  getUser,
};
