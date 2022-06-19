const express = require("express");
const mangaController = require("../controllers/manga.controller");

const authMiddle = require("../middleware/authentication.middleware");

const router = express.Router();

router.get("/sources", authMiddle.authenticateToken, mangaController.getSources);

router.get("/:source/mangas", authMiddle.authenticateToken, mangaController.getMangas);

router.get("/:source/mangas/:mangaId", authMiddle.authenticateToken, mangaController.getManga);

router.get("/:source/mangas/:mangaId/chapters", authMiddle.authenticateToken, mangaController.getChapters);

router.post("/:source/mangas/:mangaId/chapters/download", authMiddle.authenticateToken, mangaController.getPages);

module.exports = router;
