import { Response, Request } from "express";

import * as Version from "../utils/version";

/**
 * Controller for getting the current version of the backend.
 * @param req - The http request
 * @param res - The http response
 */
export const getVersion = (req: Request, res: Response): void => {
  let version = Version.getCurrentVersion();
  res.send(JSON.stringify({ version: version }));
};

/**
 * Controller for getting the newest available backend version.
 * @param req - The http request
 * @param res - The http response
 */
export const getAvailableBackendVersion = (req: Request, res: Response): void => {
  let newVersion = Version.checkAvailableBackendVersion();
  res.send(JSON.stringify({ newBackendVersion: newVersion }));
};

/**
 * Controller for getting the newest available frontend version.
 * @param req - The http request
 * @param res - The http response
 */
export const getAvailableFrontendVersion = (req: Request, res: Response): void => {
  let newVersion = Version.checkAvailableFrontendVersion();
  res.send(JSON.stringify({ newFrontendVersion: newVersion }));
};
