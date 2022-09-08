import passport from "passport";
import passportLocal from "passport-local";
import bcrypt from "bcrypt";
import { Request, Response, RequestHandler, NextFunction } from "express";

import UserDB from "../providers/users.database";

import AuthenticationTokenMissingException from "../exceptions/AuthenticationTokenMissingException";

const LocalStrategy = passportLocal.Strategy;

export default class AuthMiddleware {
  private static instance: AuthMiddleware;

  private constructor() {}

  static getInstance(): AuthMiddleware {
    if (!AuthMiddleware.instance) {
      AuthMiddleware.instance = new AuthMiddleware();
    }
    return AuthMiddleware.instance;
  }

  initialize(pp: passport.PassportStatic) {
    const db = UserDB.getInstance();

    pp.use(new LocalStrategy({ usernameField: "username" }, this.authenticateUser));
    pp.serializeUser((user: any, done) => done(null, user.id));
    pp.deserializeUser((id: string, done) => {
      done(null, db.getUserById(id));
    });
  }

  private async authenticateUser(username: string, password: string, done: Function) {
    const db = UserDB.getInstance();
    const user = db.getUserByUsername(username);
    if (!user) {
      return done(null, false, { message: "No user found with that username" });
    }

    try {
      if (await bcrypt.compare(password, user.hashedPassword)) {
        return done(null, user);
      } else {
        return done(null, false, { message: "Password incorrect!" });
      }
    } catch (err) {
      return done(err);
    }
  }

  checkAuthentication(req: Request, res: Response, next: NextFunction) {
    if (req.isAuthenticated()) {
      return next();
    }
    res.redirect("/auth/login");
    return next(new AuthenticationTokenMissingException());
  }
}
