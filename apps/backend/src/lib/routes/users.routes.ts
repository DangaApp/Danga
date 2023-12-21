import express from "express";

import * as userController from "../controllers/users.controller";
import { checkAuthenticated, checkNotAuthenticated, checkCreds, hasPerms } from "../middleware/auth.middleware";

import * as authConfig from "../config/authentication.config.json";
const roles = authConfig.ROLES;

export const router = express.Router();

router.post("/login", checkNotAuthenticated, checkCreds, userController.login);

router.post("/logout", checkAuthenticated, userController.logout);

router.post("/register", checkAuthenticated, userController.register);

router.post("/changePassword", checkAuthenticated, hasPerms(roles.ADMIN), userController.changePassword);

router.post("/changePermissions", checkAuthenticated, hasPerms(roles.ADMIN), userController.changePermissions);

router.delete("/removeUser", checkAuthenticated, hasPerms(roles.ADMIN), userController.removeUser);

router.get("/roles", checkAuthenticated, hasPerms(roles.ADMIN), userController.getRoles);
