"use strict";

const express = require("express");

const Database = require("./lib/helpers/db");
const MangaLife = require("./lib/sources/mangaLife");

const db = new Database();
const app = express();
const HOST = "0.0.0.0";
const PORT = 5000;

const sources = {
  MangaLife: new MangaLife(),
};

app.get("/", (req, res) => {
  res.send("Hello world");
});

app.get("/sources", (req, res) => {
  res.send(JSON.stringify({ sources: [{ name: "MangaLife", url: "https://manga4life.com" }] }));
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

// app.post("/:source/mangas/:mangaId/chapters/download", async (req, res) => {
//   let source = sources[req.params.source];
//   let chapters = req.body;
//   source.downloadChapter();
//   res.send(req.params);
// });

app.listen(PORT, HOST, () => console.log(`Running on port ${PORT}`));
