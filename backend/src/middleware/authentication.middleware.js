const jwt = require("jsonwebtoken");

const authConfig = require("../config/authentication.config.json");

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authheader && authHeader.split(" ")[1];

  if (token == null) {
    return res.sendStatus(401);
  }

  jwt.verify(token, authConfig.ACCESS_TOKEN_SECRET, (err, user) => {
    if (err) {
      return res.sendStatus(403);
    }

    req.user = user;
    next();
  });
};

module.exports = {
  authenticateToken,
};
