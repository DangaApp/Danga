import express from "express";

import * as debugController from "../controllers/debug.controller";
import { checkAuthenticated, hasPerms } from "../middleware/auth.middleware";

import * as authConfig from "../config/authentication.config.json";
const roles = authConfig.ROLES;

export const router = express.Router();

router.get("/databases", checkAuthenticated, hasPerms(roles.ADMIN), debugController.getDBContents);
