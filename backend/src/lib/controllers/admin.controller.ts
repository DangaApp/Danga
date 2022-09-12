import { Response, Request } from "express";

import Version from "../utils/Version";
import JsonResponse from "../models/JsonResponse";
import NamingFormatTypes from "../utils/namingFormat/NamingFormatTypes";

/**
 * Controller for getting the current version of the backend.
 * @param req - The http request
 * @param res - The http response
 */
export function getVersion(req: Request, res: Response): void {
  let version = Version.getCurrentVersion();
  res.json(new JsonResponse(true, { version: version }));
}

/**
 * Controller for getting the newest available backend version.
 * @param req - The http request
 * @param res - The http response
 */
export function getAvailableBackendVersion(req: Request, res: Response): void {
  let newVersion = Version.checkAvailableBackendVersion();
  res.json(new JsonResponse(true, { newBackendVersion: newVersion }));
}

/**
 * Controller for getting the newest available frontend version.
 * @param req - The http request
 * @param res - The http response
 */
export function getAvailableFrontendVersion(req: Request, res: Response): void {
  let newVersion = Version.checkAvailableFrontendVersion();
  res.json(new JsonResponse(true, { newFrontendVersion: newVersion }));
}

export function tailLog(req: Request, res: Response): void {}

export function downloadLog(req: Request, res: Response): void {}

export function getNamingFormatTypes(req: Request, res: Response): void {
  const namingFormatTypes = NamingFormatTypes.getInstance();
  const types = namingFormatTypes.Types;
  res.json(new JsonResponse(true, types));
}
