import express from "express";

import * as mangaController from "../controllers/manga.controller";
import { checkAuthenticated } from "../middleware/auth.middleware";

export const router = express.Router();

router.get("/sources", checkAuthenticated, mangaController.getSources);

router.get("/titles", checkAuthenticated, mangaController.getTitles);

router.get("/titleSearch", checkAuthenticated, mangaController.searchForTitle);

router.get("/title/:mangaId", checkAuthenticated, mangaController.getTitle);

router.get("/multipleTitles", checkAuthenticated, mangaController.getMultipleTitles);

router.get("/title/:mangaId/chapters", checkAuthenticated, mangaController.getChapters);

router.post("/title/:mangaId/chapters/download", checkAuthenticated, mangaController.downloadChapters);

router.post("/watching", checkAuthenticated, mangaController.startWatching);

router.delete("/watching", checkAuthenticated, mangaController.stopWatching);

router.patch("/watching", checkAuthenticated, mangaController.updateWatching);

router.get("/watching", checkAuthenticated, mangaController.getWatching);

router.post("/forceScan", checkAuthenticated, mangaController.forceScan);

router.get("/localManga", checkAuthenticated, mangaController.getLocalManga);

router.get("/coverPhotos", mangaController.getCoverPhotos);
