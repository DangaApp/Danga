const express = require("express");
const mangaController = require("../controllers/manga.controller");

const authMiddle = require("../middleware/authentication.middleware");

const authConfig = require("../config/authentication.config.json");

const router = express.Router();

router.get("/sources", authMiddle.verifyPerms(authConfig.ROLES.USER), mangaController.getSources);

router.get("/:source/mangas", authMiddle.verifyPerms(authConfig.ROLES.USER), mangaController.getMangas);

router.get("/:source/mangas/:mangaId", authMiddle.verifyPerms(authConfig.ROLES.USER), mangaController.getManga);

router.get("/:source/mangas/:mangaId/chapters", authMiddle.verifyPerms(authConfig.ROLES.USER), mangaController.getChapters);

router.post(
  "/:source/mangas/:mangaId/chapters/download",
  authMiddle.verifyPerms(authConfig.ROLES.USER),
  mangaController.getPages
);

module.exports = router;
