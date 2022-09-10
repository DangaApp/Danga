import express from "express";

import * as userController from "../controllers/users.controller";
import { checkAuthenticated, checkNotAuthenticated, checkCreds } from "../middleware/auth.middleware";

export const router = express.Router();

router.post("/login", checkNotAuthenticated, checkCreds, userController.login);

router.post("/logout", checkAuthenticated, userController.logout);

router.post("/register", checkAuthenticated, userController.register);
