import { Response, Request } from "express";
import { Sources } from "../sources/Sources";

/**
 * Controller for getting the available sources.
 * @param req - The http request
 * @param res - The http response
 */
export const getSources = (req: Request, res: Response) => {
  (req: Request, res: Response) => {
    res.send(JSON.stringify({ sources: Sources.getSourceNamesAndUrls() }));
  };
};

/**
 * Controller for getting all of the available manga titles for a particular source.
 * @param req - The http request
 * @param res - The http response
 */
export const getTitles = async (req: Request, res: Response) => {
  let titles = await Sources.getTitles(req.params.source);
  res.send(JSON.stringify({ mangas: titles }));
};

/**
 * Controller for getting information about a particular manga.
 * @param req - The http request
 * @param res - The http response
 */
export const getManga = async (req: Request, res: Response) => {
  let manga = await Sources.getManga(req.params.source, req.params.mangaId);
  res.send(manga);
};

/**
 * Controller for getting the available chapters for a particular manga.
 * @param req - The http request
 * @param res - The http response
 */
export const getChapters = async (req: Request, res: Response) => {
  let chapters = await Sources.getChapters(req.params.source, req.params.mangaId);
  res.send(chapters);
};

/**
 * Controller for requesting the download of the specified chapters.
 * @param req - The http request
 * @param res - The http response
 */
export const getPages = async (req: Request, res: Response) => {
  let chapters = req.body.chapters;
  if (Array.isArray(chapters)) {
    for (let i = 0; i < chapters.length; i++) {
      let chapter = chapters[i];
      await Sources.downloadChapter(req.params.source, chapter);
    }
    res.status(200).send("Success");
  } else {
    console.error(req.body);
    res.status(400).send("Chapters must be an array.");
  }
};
