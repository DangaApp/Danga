"use strict";

const express = require("express");
const bodyParser = require("body-parser");

// const Database = require("./lib/helpers/db");
const Engine = require("./lib/helpers/engine");
const engine = new Engine();

// const db = new Database();
const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const HOST = "0.0.0.0";
const PORT = 5000;

app.get("/", (req, res) => {
  res.send("Hello world");
});

app.get("/sources", (req, res) => {
  res.send(JSON.stringify({ sources: engine.getSourceNamesandUrls() }));
});

app.get("/:source/mangas", async (req, res) => {
  let source = sources[req.params.source];
  let titles = await source.fetchTitles();
  res.send(JSON.stringify({ mangas: titles }));
});

app.get("/:source/mangas/:mangaId", async (req, res) => {
  let source = sources[req.params.source];
  let manga = await source.fetchManga(req.params.mangaId);
  res.send(manga);
});

app.get("/:source/mangas/:mangaId/chapters", async (req, res) => {
  let source = sources[req.params.source];
  let chapters = await source.fetchChapters(req.params.mangaId);
  res.send(chapters);
});

app.post("/:source/mangas/:mangaId/chapters/download", async (req, res) => {
  let source = sources[req.params.source];
  let chapters = req.body.chapters;
  if (Array.isArray(chapters)) {
    for (let i = 0; i < chapters.length; i++) {
      let chapter = chapters[i];
      await source.downloadChapter(chapter);
    }
    res.status(200).send("Success");
  } else {
    console.error(req.body);
    res.status(400).send("Chapters must be an array.");
  }
});

app.listen(PORT, HOST, () => console.log(`Running on port ${PORT}`));
