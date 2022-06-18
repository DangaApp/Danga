const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const usersDB = require("../providers/users.database");

const jwtConfig = require("../config/authentication.config.json");

const login = async (req, res) => {
  const username = req.body.username;
  const plainPassword = req.body.password;
  const hashedPassword = await bcrypt.hash(plainPassword, 10);

  const user = usersDB.getUser(username);
  if (user == null) {
    res.status(403).send();
    return;
  }

  if (user.hashedPassword != hashedPassword) {
    res.status(403).send();
    return;
  }

  const accessToken = jwt.sign(user, jwtConfig.ACCESS_TOKEN_SECRET);
  res.json({ accessToken: accessToken });
  return;
};

const logout = (req, res) => {};

const signup = (req, res) => {
  const username = req.body.username;
  if (db.isUser(username)) {
    res.status(400).send("User already exists");
    return;
  }
  const plainPassword = req.body.password;
  
  const hashedPassword = await bcrypt.hash(plainPassword, 10);

  db.addUser(username, hashedPassword);
  res.status(200).send();
};

module.exports = {
  login,
  logout,
  signup,
};
