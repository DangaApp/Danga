import express from "express";

// import * as authMiddle from "../middleware/authentication.middleware";
import * as adminController from "../controllers/admin.controller";
import { checkAuthenticated, hasPerms } from "../middleware/auth.middleware";

import * as authConfig from "../config/authentication.config.json";
const roles = authConfig.ROLES;

export const router = express.Router();

router.get("/backendVersion", checkAuthenticated, hasPerms(roles.ADMIN), adminController.getVersion);

router.get("/availableBackend", checkAuthenticated, hasPerms(roles.ADMIN), adminController.getAvailableBackendVersion);

router.get(
  "/availableFrontend",
  checkAuthenticated,
  hasPerms(roles.ADMIN),
  adminController.getAvailableFrontendVersion
);

router.get("/tailLog", checkAuthenticated, hasPerms(roles.ADMIN), adminController.tailLog);

router.get("/downloadLog", checkAuthenticated, hasPerms(roles.ADMIN), adminController.downloadLog);

router.get("/logFiles", checkAuthenticated, hasPerms(roles.ADMIN), adminController.getLogFilenames);

router.get("/namingFormatTypes", checkAuthenticated, hasPerms(roles.ADMIN), adminController.getNamingFormatTypes);

router.get("/getBackupableDBs", checkAuthenticated, hasPerms(roles.ADMIN), adminController.getBackupableDBs);

router.post("/backupDBs", checkAuthenticated, hasPerms(roles.ADMIN), adminController.backupDBs);

router.post("/restoreDBs", checkAuthenticated, hasPerms(roles.ADMIN), adminController.restoreDBs);

router.get("/checkTransId", checkAuthenticated, hasPerms(roles.ADMIN), adminController.checkTransId);

router.get("/firstTimeLogin", checkAuthenticated, hasPerms(roles.ADMIN), adminController.checkFirstTimeLogin);
