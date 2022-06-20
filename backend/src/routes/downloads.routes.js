const express = require("express");
const downloadsController = require("../controllers/downloads.controller");

const authMiddle = require("../middleware/authentication.middleware");

const authConfig = require("../config/authentication.config.json");

const router = express.Router();

router.get("/queue", authMiddle.verifyPerms(authConfig.ROLES.USER), downloadsController.getQueue);

router.post("/addDownload", authMiddle.verifyPerms(authConfig.ROLES.USER));

router.post("/removeDownload/:id", authMiddle.verifyPerms(authConfig.ROLES.USER));

router.post("/startDownload", authMiddle.verifyPerms(authConfig.ROLES.USER));

router.post("/stopDownload", authMiddle.verifyPerms(authConfig.ROLES.USER));

router.post("/clearQueue", authMiddle.verifyPerms(authConfig.ROLES.USER));

module.exports = router;
