"use strict";

const express = require("express");
const bodyParser = require("body-parser");

// const db = new Database();
const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// const Database = require("./lib/helpers/db");
const Engine = require("./lib/helpers/engine");

const HOST = "0.0.0.0";
const PORT = 5000;

app.get("/", (req, res) => {
  res.send("Hello world");
});

// Sources
app.get("/sources", (req, res) => {
  res.send(JSON.stringify({ sources: Engine.getSourceNamesAndUrls() }));
});

app.get("/:source/mangas", async (req, res) => {
  let titles = await Engine.getMangas(req.params.source);
  res.send(JSON.stringify({ mangas: titles }));
});

app.get("/:source/mangas/:mangaId", async (req, res) => {
  let manga = await Engine.getManga(req.params.source, req.params.mangaId);
  res.send(manga);
});

app.get("/:source/mangas/:mangaId/chapters", async (req, res) => {
  let chapters = await Engine.getChapters(req.params.source, req.params.mangaId);
  res.send(chapters);
});

app.post("/:source/mangas/:mangaId/chapters/download", async (req, res) => {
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

// Download Queue
app.get("/downloadQueue", async (req, res) => {
  let queues = Engine.downloadManager.getQueues();
  res.send(JSON.stringify({ queues: queues }));
});

app.listen(PORT, HOST, () => console.log(`Running on port ${PORT}`));
