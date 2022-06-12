"use strict";

const express = require("express");
const bodyParser = require("body-parser");

// const Database = require("./lib/helpers/db");
const MangaLife = require("./lib/sources/mangaLife");

// const db = new Database();
const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const HOST = "0.0.0.0";
const PORT = 5000;

const sources = {
  MangaLife: new MangaLife(),
};

app.get("/", (req, res) => {
  let source = sources["MangaLife"];
  source.fetchPages(1);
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

app.post("/:source/mangas/:mangaId/chapters/download", async (req, res) => {
  let source = sources[req.params.source];
  let chapters = req.body.chapters;
  let result = await source.fetchPages();
  // if (Array.isArray(chapters)) {
  // var chapterPages = [];
  // chapters.forEach(async (chapter) => {
  //   chapterPages.push(await source.fetchPages(chapter));
  // });
  // let pages = await source.console.log(chapterPages);
  res.status(200).send(result);
  // } else {
  //   console.error(req.body);
  //   res.status(400).send("Chapters must be an array.");
  // }
});

app.listen(PORT, HOST, () => console.log(`Running on port ${PORT}`));
