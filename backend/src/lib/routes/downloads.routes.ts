import express from "express";

import * as downloadsController from "../controllers/downloads.controller";
// import * as authMiddle from "../middleware/authentication.middleware";
import * as authConfig from "../config/authentication.config.json";

export const router = express.Router();

// router.get("/queue", authMiddle.verifyPerms(authConfig.ROLES.USER), downloadsController.getQueue);

// router.post("/addDownload", authMiddle.verifyPerms(authConfig.ROLES.USER));

// router.post("/removeDownload/:id", authMiddle.verifyPerms(authConfig.ROLES.USER));

// router.post("/startDownload", authMiddle.verifyPerms(authConfig.ROLES.USER));

// router.post("/stopDownload", authMiddle.verifyPerms(authConfig.ROLES.USER));

// router.post("/clearQueue", authMiddle.verifyPerms(authConfig.ROLES.USER));
