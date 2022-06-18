const express = require("express");

const router = express.Router();

const userController = require("../controllers/users.controller");

router.post("/login", userController.login);

router.post("/logout");

router.post("/signup");

module.exports = router;
