import express from "express";

import * as mangaController from "../controllers/manga.controller";
import { checkAuthenticated, hasPerms } from "../middleware/auth.middleware";
import * as authConfig from "../config/authentication.config.json";

const roles = authConfig.ROLES;

export const router = express.Router();

router.get("/sources", checkAuthenticated, mangaController.getSources);

router.get("/:source/titles", checkAuthenticated, mangaController.getTitles);

router.get("/titles", checkAuthenticated, mangaController.getAllTitles);

router.get("/:source/mangas/:mangaId", checkAuthenticated, mangaController.getManga);

router.get("/:source/mangas/:mangaId/chapters", checkAuthenticated, mangaController.getChapters);

router.post("/:source/mangas/:mangaId/chapters/download", checkAuthenticated, mangaController.getPages);

router.post("/startWatching", checkAuthenticated, mangaController.startWatching);

router.post("/stopWatching", checkAuthenticated, mangaController.stopWatching);

router.post("/updateWatching", checkAuthenticated, mangaController.updateWatching);

router.get("/watched", checkAuthenticated, mangaController.getWatching);
