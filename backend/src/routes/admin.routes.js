const express = require("express");
const adminController = require("../controllers/admin.controller");

const router = express.Router();

router.get("/backendVersion", adminController.getVersion);

router.get("/availableBackend", adminController.getAvailableBackendVersion);

router.get("/availableFrontend", adminController.getAvailableFrontendVersion);

router.get("/getInstallType", adminController.getInstallType);

module.exports = router;
