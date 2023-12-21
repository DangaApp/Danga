import { Response, Request } from "express";
import Stumper from "stumper";

import { Sources } from "../sources/Sources";
import JsonResponse from "../models/JsonResponse";
import WatchedManga from "../providers/watchedManga.database";
import { FileScannerTask } from "../utils/scheduler/tasks/FileScannerTask";
import LocalMangaDB from "../providers/localManga.database";
import { MangaIndex } from "../utils/allMangaDB/mangadex";

/**
 * Controller for getting the available sources.
 * @param req - The http request
 * @param res - The http response
 */
export function getSources(req: Request, res: Response) {
  res.json(new JsonResponse(true, Sources.getSourceNamesAndUrls()));
}

/**
 * Controller for getting a specific page of Manga titles
 * @param req - The http request
 * @param res - The http response
 */
export async function getTitles(req: Request, res: Response) {
  const { page, pageSize } = req.query;
  if (!page || !pageSize) {
    return res.status(400).json(new JsonResponse(false, "Missing parameters"));
  }

  const mIndex = new MangaIndex();
  return res.json(
    new JsonResponse(true, await mIndex.getTitleList(parseInt(page.toString()), parseInt(pageSize.toString())))
  );
}

export async function searchForTitle(req: Request, res: Response) {
  const { searchTerm, page, pageSize } = req.query;

  if (!searchTerm || !page || !pageSize) {
    return res.status(400).json(new JsonResponse(false, "Missing parameters"));
  }
  const mIndex = new MangaIndex();
  return res.json(
    new JsonResponse(
      true,
      await mIndex.searchTitle(searchTerm.toString(), parseInt(page.toString()), parseInt(pageSize.toString()))
    )
  );
}

export async function getTitle(req: Request, res: Response) {
  const id = req.params.mangaId;
  const mIndex = new MangaIndex();
  return res.json(new JsonResponse(true, await mIndex.getMangaFromId(id)));
}

export async function getMultipleTitles(req: Request, res: Response) {
  const ids = req.query.ids;
  if (!ids) return res.status(400).json(new JsonResponse(false, "Missing Ids"));
  if (!Array.isArray(ids)) return res.status(400).json(new JsonResponse(false, "Ids needs to be an array"));

  const mIndex = new MangaIndex();

  return res.json(new JsonResponse(true, await mIndex.getMultipleTitles(ids.map((id) => id.toString()))));
}

/**
 * Controller for getting the available chapters for a particular manga.
 * @param req - The http request
 * @param res - The http response
 */
export async function getChapters(req: Request, res: Response) {
  const chapters = await Sources.getChapters(req.params.mangaId);
  if (chapters.length > 0) {
    return res.json(new JsonResponse(true, chapters));
  }
  return res.status(400).json(new JsonResponse(false, "Invalid mangaId"));
}

/**
 * Controller for requesting the download of the specified chapters.
 * @param req - The http request
 * @param res - The http response
 */
export async function downloadChapters(req: Request, res: Response) {
  const mangaId = req.params.mangaId;

  const chapters = req.body.chapters;
  if (!chapters) return res.status(400).json(new JsonResponse(false, "Missing chapters"));

  if (Array.isArray(chapters)) {
    for (let i = 0; i < chapters.length; i++) {
      const chapter = chapters[i];
      if (!chapter.number) return res.status(400).json(new JsonResponse(false, "Chapter number missing"));

      if (chapter.sourceName && chapter.sourceName != "") {
        await Sources.downloadChapter(mangaId, chapter.number, chapter.sourceName);
      } else {
        await Sources.downloadChapter(mangaId, chapter.number);
      }
    }
    res.status(200).json(new JsonResponse(true, "Chapter(s) added to download queue."));
  } else {
    res.status(400).json(new JsonResponse(false, "Chapters must be an array."));
  }
}

export async function startWatching(req: Request, res: Response) {
  const db = WatchedManga.getInstance();

  const { id, whatToWatch } = req.body;
  if (!id) return res.status(400).json(new JsonResponse(false, "Missing Id"));
  if (!whatToWatch) return res.status(400).json(new JsonResponse(false, "Missing what to watch"));

  db.addManga(id, whatToWatch);
  res.status(400).json(new JsonResponse(true, `Started watching manga: ${id}`));
}

export function stopWatching(req: Request, res: Response) {
  const db = WatchedManga.getInstance();
  const id = req.body.id;

  if (!id) return res.status(400).json(new JsonResponse(false, "Missing Id"));

  const result = db.deleteManga(id);
  if (result) {
    return res.json(new JsonResponse(true, `Stopped watching manga: ${id}`));
  }
  return res.status(400).json(new JsonResponse(false, `Failed to stop watching manga: ${id}`));
}

export function updateWatching(req: Request, res: Response) {
  const db = WatchedManga.getInstance();

  const { id, whatToWatch } = req.body;
  if (!id) return res.status(400).json(new JsonResponse(false, "Missing ID"));
  if (!whatToWatch) return res.status(400).json(new JsonResponse(false, "Missing what to watch"));

  const result = db.updateManga(id, whatToWatch);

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
  Stumper.debug("Forced local manga scan started", "mangaController forceScan");
  scanningTask.run().then(() => {
    Stumper.debug("Forced local manga scan complete", "mangaController forceScan");
  });
  res.json(new JsonResponse(true, "Scan started"));
}

export function getLocalManga(req: Request, res: Response) {
  const db = LocalMangaDB.getInstance();

  res.json(new JsonResponse(true, db.getAllManga()));
}

export async function getCoverPhotos(req: Request, res: Response) {
  const mangaIndex = new MangaIndex();
  res.json(new JsonResponse(true, await mangaIndex.getMangaCovers()));
}
