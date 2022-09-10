import { Request, Response, NextFunction } from "express";
import passport from "passport";

import * as constants from "../config/constants.config.json";

export function checkAuthenticated(req: Request, res: Response, next: NextFunction) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401);
  res.json({ success: false, message: constants.authRequired });
}

export function checkNotAuthenticated(req: Request, res: Response, next: NextFunction) {
  if (req.isUnauthenticated()) {
    return next();
  }
  res.status(401);
  res.json({ success: false, message: constants.alreadySignedIn });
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
