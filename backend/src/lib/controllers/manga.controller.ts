import { Response, Request } from "express";

import { Sources } from "../sources/Sources";
import JsonResponse from "../models/JsonResponse";
import WatchedManga from "../providers/watchedManga.database";
import { IUpdateWatchedManga } from "../interfaces/db/watchedManga";
import Time from "../utils/Time";
import { Logger } from "../utils/Logger";
import { FileScannerTask } from "../utils/scheduler/tasks/FileScannerTask";
import LocalMangaDB from "../providers/localManga.database";
import { MangaIndex } from "../utils/mangaIndex/mangadex";

/**
 * Controller for getting the available sources.
 * @param req - The http request
 * @param res - The http response
 */
export function getSources(req: Request, res: Response) {
  res.json(new JsonResponse(true, { sources: Sources.getSourceNamesAndUrls() }));
}

/**
 * Controller for getting all of the available manga titles for a particular source.
 * @param req - The http request
 * @param res - The http response
 */
export async function getTitles(req: Request, res: Response) {
  let qForceDownload = req.query.forceDownload;
  let forceDownload = false;
  if (typeof qForceDownload === "string") {
    qForceDownload = qForceDownload.toLowerCase();
    forceDownload = qForceDownload == "true";
  }
  let titles = await Sources.getTitles(req.params.source, forceDownload);
  if (titles) {
    res.json(new JsonResponse(true, titles));
  } else {
    res.status(400).json(new JsonResponse(false, "Invalid source"));
  }
}

/**
 * Controller for getting all of the available manga titles
 * @param req - The http request
 * @param res - The http response
 */
export async function getAllTitles(req: Request, res: Response) {
  let qForceDownload = req.query.forceDownload;
  let forceDownload = false;
  if (typeof qForceDownload === "boolean") {
    forceDownload = qForceDownload;
  }
  let titles = await Sources.getAllTitles(forceDownload);
  res.json(new JsonResponse(true, titles));
}

/**
 * Controller for getting information about a particular manga.
 * @param req - The http request
 * @param res - The http response
 */
export async function getManga(req: Request, res: Response) {
  let manga = await Sources.getManga(req.params.source, req.params.mangaId);
  if (manga) {
    return res.json(new JsonResponse(true, manga));
  }
  return res.status(400).json(new JsonResponse(false, "Invalid source"));
}

/**
 * Controller for getting the available chapters for a particular manga.
 * @param req - The http request
 * @param res - The http response
 */
export async function getChapters(req: Request, res: Response) {
  let chapters = await Sources.getChapters(req.params.source, req.params.mangaId);
  if (chapters) {
    return res.json(new JsonResponse(true, chapters));
  }
  return res.status(400).json(new JsonResponse(false, "Invalid source"));
}

/**
 * Controller for requesting the download of the specified chapters.
 * @param req - The http request
 * @param res - The http response
 */
export async function getPages(req: Request, res: Response) {
  let chapters = req.body.chapters;
  if (Array.isArray(chapters)) {
    for (let i = 0; i < chapters.length; i++) {
      let chapter = chapters[i];
      await Sources.downloadChapter(req.params.source, chapter);
    }
    res.status(200).json(new JsonResponse(true, "Chapter(s) added to download queue."));
  } else {
    res.status(400).json(new JsonResponse(false, "Chapters must be an array."));
  }
}

export async function startWatching(req: Request, res: Response) {
  const db = WatchedManga.getInstance();
  const { id, title, source, chapters } = req.body;

  db.addManga(title, id, source, chapters);
  res.status(400).json(new JsonResponse(true, `Started watching manga: ${id}`));
}

export function stopWatching(req: Request, res: Response) {
  const db = WatchedManga.getInstance();
  const id = req.body.id;

  let result = db.deleteMangaById(id);
  if (result) {
    return res.json(new JsonResponse(true, `Stopped watching manga: ${id}`));
  }
  return res.status(400).json(new JsonResponse(false, `Failed to stop watching manga: ${id}`));
}

export function updateWatching(req: Request, res: Response) {
  const db = WatchedManga.getInstance();

  const id = req.body.id;

  let newData: IUpdateWatchedManga = {};
  if (req.body.source) {
    newData.source = req.body.source;
  }

  if (req.body.chapters) {
    newData.chapters = req.body.chapters;
  }

  newData.updateDate = Time.getCurrentTime().getTime();

  let result = db.updateManga(id, newData);

  if (result) {
    return res.json(new JsonResponse(true, `Successfully update manga: ${id}`));
  }
  return res.status(400).json(new JsonResponse(false, `Error updating manga: ${id}`));
}

export function getWatching(req: Request, res: Response) {
  const db = WatchedManga.getInstance();

  const allMangas = db.getAllManga();
  res.json(new JsonResponse(true, allMangas));
}

export function forceScan(req: Request, res: Response) {
  const scanningTask = new FileScannerTask();
  Logger.debug("Forced local manga scan started", "mangaController forceScan");
  scanningTask.run().then(() => {
    Logger.debug("Forced local manga scan complete", "mangaController forceScan");
  });
  res.json(new JsonResponse(true, "Scan started"));
}

export function getLocalManga(req: Request, res: Response) {
  const db = LocalMangaDB.getInstance();

  res.json(new JsonResponse(true, db.getAllManga()));
}

export async function getCoverPhotos(req: Request, res: Response) {
  const mangaIndex = new MangaIndex();
  res.json(new JsonResponse(true, mangaIndex.getMangaCovers()));
}

export async function getMangaDex(req: Request, res: Response) {
  const { page, pageSize } = req.body;
  if (!page || !pageSize) {
    return res.status(400).json(new JsonResponse(false, "Missing parameters"));
  }
  const mIndex = new MangaIndex();
  return res.json(new JsonResponse(true, await mIndex.getTitleList(page, pageSize)));
}

export async function searchMangaDex(req: Request, res: Response) {
  const { searchTerm, page, pageSize } = req.body;

  if (!searchTerm || !page || !pageSize) {
    return res.status(400).json(new JsonResponse(false, "Missing parameters"));
  }
  const mIndex = new MangaIndex();
  return res.json(new JsonResponse(true, await mIndex.searchTitle(searchTerm, page, pageSize)));
}
