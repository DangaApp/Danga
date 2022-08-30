import express from "express";

import * as mangaController from "../controllers/manga.controller";
// import * as authMiddle from "../middleware/authentication.middleware";
import * as authConfig from "../config/authentication.config.json";

export const router = express.Router();

// router.get("/sources", authMiddle.verifyPerms(authConfig.ROLES.USER), mangaController.getSources);

// router.get("/:source/mangas", authMiddle.verifyPerms(authConfig.ROLES.USER), mangaController.getTitles);

// router.get("/:source/mangas/:mangaId", authMiddle.verifyPerms(authConfig.ROLES.USER), mangaController.getManga);

// router.get("/:source/mangas/:mangaId/chapters", authMiddle.verifyPerms(authConfig.ROLES.USER), mangaController.getChapters);

// router.post(
//   "/:source/mangas/:mangaId/chapters/download",
//   authMiddle.verifyPerms(authConfig.ROLES.USER),
//   mangaController.getPages
// );
