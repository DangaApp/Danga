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

router.post("/watching", checkAuthenticated, mangaController.startWatching);

router.delete("/watching", checkAuthenticated, mangaController.stopWatching);

router.patch("/watching", checkAuthenticated, mangaController.updateWatching);

router.get("/watching", checkAuthenticated, mangaController.getWatching);

router.post("/forceScan", checkAuthenticated, mangaController.forceScan);

router.get("/localManga", checkAuthenticated, mangaController.getLocalManga);

router.get("/coverPhotos", mangaController.getCoverPhotos);

router.get("/mangaDex", checkAuthenticated, mangaController.getMangaDex);

router.get("/mangaSearch", checkAuthenticated, mangaController.searchMangaDex);
