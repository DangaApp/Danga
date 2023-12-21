import { Request, Response, NextFunction } from "express";
import passport from "passport";

import * as constants from "../config/constants.config.json";
import JsonResponse from "../models/JsonResponse";

export function checkAuthenticated(req: Request, res: Response, next: NextFunction) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401);
  res.json(new JsonResponse(false, constants.authRequired));
}

export function checkNotAuthenticated(req: Request, res: Response, next: NextFunction) {
  if (req.isUnauthenticated()) {
    return next();
  }
  res.status(401);
  res.json(new JsonResponse(false, constants.alreadySignedIn));
}

export function checkCreds(req: Request, res: Response, next: NextFunction) {
  passport.authenticate("local", function (err, user, info) {
    if (err) {
      return next(err);
    }

    if (!user) {
      res.status(401);
      return res.json(info);
    }

    req.login(user, (err) => {
      if (err) {
        return next(err);
      }
      return next();
    });
  })(req, res, next);
}

export function hasPerms(...reqPerms: Array<number>) {
  return (req: Request, res: Response, next: NextFunction) => {
    for (let i = 0; i < reqPerms.length; i++) {
      if (!req.user?.permissions.includes(reqPerms[i])) {
        return res.status(401).json(new JsonResponse(false, constants.insufficientPerms));
      }
    }
    next();
  };
}
