"use strict";

const express = require("express");

const sources = {
  mangaLife: new MangaLife(),
};

const listMangas = require("./lib/routes/mangas.js");
const mangaInfo = require("./lib/routes/mangaInfo.js");
const mangaChapters = require("./lib/routes/mangaChapters.js");
const downloadChapter = require("./lib/routes/downloadChapter.js");

const HOST = "0.0.0.0";
const PORT = 5000;

const app = express();
app.get("/", (req, res) => {
  res.send("Hello world");
});

app.get("/sources", (req, res) => {});

app.get("/:source/mangas", async (req, res) => {
  let mangas = await listMangas();
  res.send(mangas);
});

app.get("/mangas/:mangaId", async (req, res) => {
  let manga = await mangaInfo(req.params.mangaId);
  res.send(manga);
});

app.get("/mangas/:mangaId/chapters", async (req, res) => {
  let chapters = await mangaChapters(req.params.mangaId);
  res.send(chapters);
});

app.post("/mangas/:mangaId/chapter/download", async (req, res) => {
  downloadChapter();
  res.send(req.params);
});

app.listen(PORT, HOST, () => console.log(`Running on port ${PORT}`));

// (async () => {
//   const browser = await puppeteer.launch();
//   const page = await browser.newPage();

//   await page.goto("https://manga4life.com/directory/", { waitUntil: "networkidle0" });
//   await page.waitForSelector("div[ng-repeat]");
//   const titleAndUrl = await page.evaluate(() => {
//     return [...document.querySelectorAll("div[ng-repeat] a")].map((elem) => [elem.textContent, elem.href]);
//   });
//   await browser.close();
//   console.log(titleAndUrl);
// })();
