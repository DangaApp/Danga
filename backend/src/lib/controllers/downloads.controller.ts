import { Response, Request } from "express";
import DownloadManager from "../utils/downloader/DownloadManager";
import JsonResponse from "../models/JsonResponse";

/**
 * Controller for getting the download queue.
 * @param req - The http request
 * @param res - The http response
 */
export const getQueue = (req: Request, res: Response): void => {
  let downloadManager = DownloadManager.getInstance();
  // let queues = downloadManager.Queues;
  // res.json(new JsonResponse(true, { queues: queues }));
};
