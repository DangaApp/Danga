const Engine = require("../utils/engine");

const getSources = (req, res) => {
  (req, res) => {
    res.send(JSON.stringify({ sources: Engine.getSourceNamesAndUrls() }));
  };
};

const getMangas = async (req, res) => {
  let titles = await Engine.getMangas(req.params.source);
  res.send(JSON.stringify({ mangas: titles }));
};

const getManga = async (req, res) => {
  let manga = await Engine.getManga(req.params.source, req.params.mangaId);
  res.send(manga);
};

const getChapters = async (req, res) => {
  let chapters = await Engine.getChapters(req.params.source, req.params.mangaId);
  res.send(chapters);
};

const getPages = async (req, res) => {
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
};

module.exports = {
  getSources,
  getMangas,
  getManga,
  getChapters,
  getPages,
};
