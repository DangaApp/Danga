import express from "express";

import * as downloadsController from "../controllers/downloads.controller";
import { checkAuthenticated } from "../middleware/auth.middleware";

export const router = express.Router();

router.get("/queue", checkAuthenticated, downloadsController.getQueue);

// router.post("/addDownload", authMiddle.verifyPerms(authConfig.ROLES.USER));

// router.post("/removeDownload/:id", authMiddle.verifyPerms(authConfig.ROLES.USER));

// router.post("/startDownload", authMiddle.verifyPerms(authConfig.ROLES.USER));

// router.post("/stopDownload", authMiddle.verifyPerms(authConfig.ROLES.USER));

// router.post("/clearQueue", authMiddle.verifyPerms(authConfig.ROLES.USER));
