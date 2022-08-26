import { Response, Request } from "express";
import { DownloadManager } from "../utils/downloader/DownloadManager";

export const getQueue = (req: Request, res: Response): void => {
  let downloadManager = DownloadManager.getInstance();
  let queues = downloadManager.Queues;
  res.send(JSON.stringify({ queues: queues }));
};
