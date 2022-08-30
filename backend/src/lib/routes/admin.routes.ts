import express from "express";

// import * as authMiddle from "../middleware/authentication.middleware";
import * as adminController from "../controllers/admin.controller";
import * as authConfig from "../config/authentication.config.json";

export const router = express.Router();

// router.get("/backendVersion", authMiddle.verifyPerms(authConfig.ROLES.ADMIN), adminController.getVersion);

// router.get("/availableBackend", authMiddle.verifyPerms(authConfig.ROLES.ADMIN), adminController.getAvailableBackendVersion);

// router.get("/availableFrontend", authMiddle.verifyPerms(authConfig.ROLES.ADMIN), adminController.getAvailableFrontendVersion);
