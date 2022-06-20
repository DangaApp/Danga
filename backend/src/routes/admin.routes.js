const express = require("express");
const adminController = require("../controllers/admin.controller");
const authMiddle = require("../middleware/authentication.middleware");

const authConfig = require("../config/authentication.config.json");

const router = express.Router();

router.get("/backendVersion", authMiddle.verifyPerms(authConfig.ROLES.ADMIN), adminController.getVersion);

router.get("/availableBackend", authMiddle.verifyPerms(authConfig.ROLES.ADMIN), adminController.getAvailableBackendVersion);

router.get("/availableFrontend", authMiddle.verifyPerms(authConfig.ROLES.ADMIN), adminController.getAvailableFrontendVersion);

module.exports = router;
