import express from "express";

import * as userController from "../controllers/users.controller";
import AuthMiddleware from "../middleware/auth.middleware";

export const router = express.Router();

const authMiddleware = AuthMiddleware.getInstance();

router.post("/login", authMiddleware.checkNotAuthenticated, userController.login);

// router.post("/logout", userController.logout);

router.post("/register", authMiddleware.checkAuthenticated, userController.register);
