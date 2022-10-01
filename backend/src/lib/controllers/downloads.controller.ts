import { Response, Request } from "express";
import DownloadManager from "../utils/downloader/DownloadManager";
import DownloadsDB from "../providers/downloads.database";
import JsonResponse from "../models/JsonResponse";

/**
 * Controller for getting the download queue.
 * @param req - The http request
 * @param res - The http response
 */
export const getQueue = (req: Request, res: Response): void => {
  const db = DownloadsDB.getInstance();
  res.json(new JsonResponse(true, db.getAllQueues()));
};
