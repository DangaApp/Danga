const express = require("express");
const mangaController = require("../controllers/manga.controller");

const router = express.Router();

router.get("/sources", mangaController.getSources);

router.get("/:source/mangas", mangaController.getMangas);

router.get("/:source/mangas/:mangaId", mangaController.getManga);

router.get("/:source/mangas/:mangaId/chapters", mangaController.getChapters);

router.post("/:source/mangas/:mangaId/chapters/download", mangaController.getPages);

module.exports = router;
