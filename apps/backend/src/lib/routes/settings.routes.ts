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

router.get("/mangaDex", checkAuthenticated, hasPerms(roles.ADMIN), settingsController.getMangaDex);
router.post("/mangaDex", checkAuthenticated, hasPerms(roles.ADMIN), settingsController.setMangaDex);

router.get("/notifications/types", checkAuthenticated, hasPerms(roles.ADMIN), settingsController.getNotificationTypes);
router.get(
  "/notifications/fields",
  checkAuthenticated,
  hasPerms(roles.ADMIN),
  settingsController.getNotificationTypeFields
);
router.post("/notification", checkAuthenticated, hasPerms(roles.ADMIN), settingsController.addNotification);
router.delete("/notification", checkAuthenticated, hasPerms(roles.ADMIN), settingsController.deleteNotification);
router.patch("/notification", checkAuthenticated, hasPerms(roles.ADMIN), settingsController.updateNotification);
router.get("/notifications", checkAuthenticated, hasPerms(roles.ADMIN), settingsController.getNotifications);
