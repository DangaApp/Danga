const express = require("express");

const router = express.Router();

router.post("/login");

router.post("/logout");

router.post("/signup");

module.exports = router;
