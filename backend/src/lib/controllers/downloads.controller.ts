import { Response, Request } from "express";

const Engine = require("../utils/engine");

export const getQueue = (req: Request, res: Response): void => {
  let queues = Engine.downloadManager.getQueues();
  res.send(JSON.stringify({ queues: queues }));
};
