import { Response, Request } from "express";

import Version from "../utils/Version";
import JsonResponse from "../models/JsonResponse";

/**
 * Controller for getting the current version of the backend.
 * @param req - The http request
 * @param res - The http response
 */
export const getVersion = (req: Request, res: Response): void => {
  let version = Version.getCurrentVersion();
  res.json(new JsonResponse(true, { version: version }));
};

/**
 * Controller for getting the newest available backend version.
 * @param req - The http request
 * @param res - The http response
 */
export const getAvailableBackendVersion = (req: Request, res: Response): void => {
  let newVersion = Version.checkAvailableBackendVersion();
  res.json(new JsonResponse(true, { newBackendVersion: newVersion }));
};

/**
 * Controller for getting the newest available frontend version.
 * @param req - The http request
 * @param res - The http response
 */
export const getAvailableFrontendVersion = (req: Request, res: Response): void => {
  let newVersion = Version.checkAvailableFrontendVersion();
  res.json(new JsonResponse(true, { newFrontendVersion: newVersion }));
};
