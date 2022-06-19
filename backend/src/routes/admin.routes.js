const express = require("express");
const adminController = require("../controllers/admin.controller");
const authMiddle = require("../middleware/authentication.middleware");

const router = express.Router();

router.get("/backendVersion", authMiddle.authenticateToken, adminController.getVersion);

router.get("/availableBackend", authMiddle.authenticateToken, adminController.getAvailableBackendVersion);

router.get("/availableFrontend", authMiddle.authenticateToken, adminController.getAvailableFrontendVersion);

router.get("/getInstallType", authMiddle.authenticateToken, adminController.getInstallType);

module.exports = router;
