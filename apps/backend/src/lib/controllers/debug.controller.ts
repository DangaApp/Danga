import { Response, Request } from "express";

import JsonResponse from "../models/JsonResponse";
import DownloadsDB from "../providers/downloads.database";
import LocalMangaDB from "../providers/localManga.database";
import NotificationDB from "../providers/notifications.database";
import SettingsDB from "../providers/settings.database";
import UserDB from "../providers/users.database";
import WatchedManga from "../providers/watchedManga.database";

/**
 * Controller for getting the current version of the backend.
 * @param req - The http request
 * @param res - The http response
 */
export function getDBContents(req: Request, res: Response) {
  const out = [];
  const allDbs: Array<{ name: string; obj: any }> = [
    { name: "downloads", obj: DownloadsDB },
    { name: "localmanga", obj: LocalMangaDB },
    { name: "notifications", obj: NotificationDB },
    { name: "settings", obj: SettingsDB },
    { name: "users", obj: UserDB },
    { name: "watchedmanga", obj: WatchedManga },
  ];

  const input = req.body.names;
  let dbs: Array<string> = [];
  if (input) {
    dbs = JSON.parse(input);
  }
  if (dbs && !Array.isArray(dbs)) {
    return res.status(400).json(new JsonResponse(false, "Body must be an array"));
  }

  if (!dbs || dbs.length == 0) {
    dbs = allDbs.map((val) => val.name);
  }

  // convert to lowercase
  dbs = dbs.map((element) => {
    return element.toLowerCase();
  });

  for (let i = 0; i < dbs.length; i++) {
    const db = dbs[i];
    const dbInfo = allDbs.find((val) => val.name == db);
    if (dbInfo) {
      const database = dbInfo.obj.getInstance();
      const content = database.getAllKeysAndValues();
      out.push({ dbName: dbInfo.name, content: content });
    }
  }
  return res.json(new JsonResponse(true, out));
}
