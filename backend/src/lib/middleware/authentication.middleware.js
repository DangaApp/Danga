const jwt = require("jsonwebtoken");

const authConfig = require("../config/authentication.config.json");

const authenticateToken = (req, res, next) => {
  const token = req.header("Authorization");

  if (token == null) {
    return res.status(401).send("Access Denied");
  }

  jwt.verify(token, authConfig.ACCESS_TOKEN_SECRET, (err, user) => {
    if (err) {
      return res.status(400).send("Invalid token");
    }

    req.user = user;
    next();
  });
};

const verifyPerms = (...allowedPerms) => {
  return (req, res, next) => {
    const permsArray = [...allowedPerms];
    const token = req.header("Authorization");

    const user = jwt.decode(token, authConfig.ACCESS_TOKEN_SECRET);
    const userPerms = user.permissions;

    for (let i = 0; i <= permsArray.length; i++) {
      if (!userPerms.includes(permsArray[i])) {
        return res.status(401).send("Access Denied");
      }
    }

    next();
  };
};

module.exports = {
  authenticateToken,
  verifyPerms,
};
