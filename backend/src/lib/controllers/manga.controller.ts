import { Response, Request } from "express";

const Engine = require("../utils/engine");

export const getSources = (req: Request, res: Response) => {
  (req: Request, res: Response) => {
    res.send(JSON.stringify({ sources: Engine.getSourceNamesAndUrls() }));
  };
};

export const getMangas = async (req: Request, res: Response) => {
  let titles = await Engine.getMangas(req.params.source);
  res.send(JSON.stringify({ mangas: titles }));
};

export const getManga = async (req: Request, res: Response) => {
  let manga = await Engine.getManga(req.params.source, req.params.mangaId);
  res.send(manga);
};

export const getChapters = async (req: Request, res: Response) => {
  let chapters = await Engine.getChapters(req.params.source, req.params.mangaId);
  res.send(chapters);
};

export const getPages = async (req: Request, res: Response) => {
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
