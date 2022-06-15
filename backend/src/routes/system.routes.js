//TODO: Pull the logic out to the controller file
const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  res.send("Hello world");
});

module.exports = router;
