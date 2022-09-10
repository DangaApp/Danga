import express from "express";

import * as mangaController from "../controllers/manga.controller";

export const router = express.Router();

router.get("/sources", mangaController.getSources);

router.get("/:source/mangas", mangaController.getTitles);

router.get("/:source/mangas/:mangaId", mangaController.getManga);

router.get("/:source/mangas/:mangaId/chapters", mangaController.getChapters);

router.post("/:source/mangas/:mangaId/chapters/download", mangaController.getPages);
