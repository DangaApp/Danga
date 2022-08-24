import { Response, Request } from "express";

import * as Version from "../utils/version";

export const getVersion = (req: Request, res: Response): void => {
  let version = Version.getCurrentVersion();
  res.send(JSON.stringify({ version: version }));
};

export const getAvailableBackendVersion = (req: Request, res: Response): void => {
  let newVersion = Version.checkAvailableBackendVersion();
  res.send(JSON.stringify({ newBackendVersion: newVersion }));
};

export const getAvailableFrontendVersion = (req: Request, res: Response): void => {
  let newVersion = Version.checkAvailableFrontendVersion();
  res.send(JSON.stringify({ newFrontendVersion: newVersion }));
};
