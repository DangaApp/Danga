import express from "express";

import * as settingsController from "../controllers/settings.controller";
import { checkAuthenticated, hasPerms } from "../middleware/auth.middleware";

import * as authConfig from "../config/authentication.config.json";
const roles = authConfig.ROLES;

export const router = express.Router();

router.get("/mediaManagement", checkAuthenticated, hasPerms(roles.ADMIN), settingsController.getMediaManagement);
router.post("/mediaManagement", checkAuthenticated, hasPerms(roles.ADMIN), settingsController.setMediaManagement);

router.get("/system", checkAuthenticated, hasPerms(roles.ADMIN), settingsController.getSystem);
router.post("/system", checkAuthenticated, hasPerms(roles.ADMIN), settingsController.setSystem);
