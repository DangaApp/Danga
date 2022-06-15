//TODO: Pull the logic out to the controller file
const express = require("express");
const router = express.Router();

const mangaController = require("../controllers/manga.controller");

router.get("/sources", (req, res) => {
  res.send(JSON.stringify({ sources: Engine.getSourceNamesAndUrls() }));
});

router.get("/:source/mangas", async (req, res) => {
  let titles = await Engine.getMangas(req.params.source);
  res.send(JSON.stringify({ mangas: titles }));
});

router.get("/:source/mangas/:mangaId", async (req, res) => {
  let manga = await Engine.getManga(req.params.source, req.params.mangaId);
  res.send(manga);
});

router.get("/:source/mangas/:mangaId/chapters", async (req, res) => {
  let chapters = await Engine.getChapters(req.params.source, req.params.mangaId);
  res.send(chapters);
});

router.post("/:source/mangas/:mangaId/chapters/download", async (req, res) => {
  let chapters = req.body.chapters;
  if (Array.isArray(chapters)) {
    for (let i = 0; i < chapters.length; i++) {
      let chapter = chapters[i];
      await Engine.downloadChapter(req.params.source, chapter);
    }
    res.status(200).send("Success");
  } else {
    console.error(req.body);
    res.status(400).send("Chapters must be an array.");
  }
});

module.exports = router;
