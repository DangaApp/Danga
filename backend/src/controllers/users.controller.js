const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const usersDB = require("../providers/users.database");

const jwtConfig = require("../config/authentication.config.json");

const login = async (req, res) => {
  const username = req.body.username;
  const plainPassword = req.body.password;

  const user = usersDB.getUser(username);
  if (user == null) {
    return res.status(400).send("User/Password incorrect");
  }

  try {
    if (!(await bcrypt.compare(plainPassword, user.hashedPassword))) {
      return res.status(400).send("User/Password incorrect");
    }
  } catch {
    return res.sendStatus(500);
  }

  const accessToken = jwt.sign(user, jwtConfig.ACCESS_TOKEN_SECRET);
  res.json({ accessToken: accessToken });
  return;
};

const logout = (req, res) => {};

const signup = async (req, res) => {
  const username = req.body.username;
  console.log(`New User: ${username}`);
  if (usersDB.isUser(username)) {
    res.status(400).send("User already exists");
    return;
  }
  const plainPassword = req.body.password;
  console.log(`New password: ${plainPassword}`);

  const hashedPassword = await bcrypt.hash(plainPassword, 10);

  usersDB.addUser(username, hashedPassword, [jwtConfig.ROLES.USER]);
  res.status(200).send("Account Created");
};

module.exports = {
  login,
  logout,
  signup,
};
