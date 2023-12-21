import { PassportStatic } from "passport";
import passportLocal from "passport-local";
import bcrypt from "bcrypt";

import UsersDB from "../providers/users.database";
import * as constants from "./constants.config.json";
import JsonResponse from "../models/JsonResponse";

export default function initialize(passport: PassportStatic) {
  const db = UsersDB.getInstance();
  const LocalStrategy = passportLocal.Strategy;

  passport.use(
    new LocalStrategy(
      { usernameField: "username", passwordField: "password" },
      async (username: string, password: string, done) => {
        const user = db.getUserByUsername(username.toLowerCase());
        // Check if the user exists
        if (!user) {
          return done(null, false, new JsonResponse(false, constants.incorrectCredentialsError));
        }

        // Check if password is correct
        const isMatch = await bcrypt.compare(password.toString(), user.hashedPassword);
        if (!isMatch) {
          return done(null, false, new JsonResponse(false, constants.incorrectCredentialsError));
        }

        return done(null, user);
      }
    )
  );

  passport.serializeUser((user: any, done) => {
    const key = db.getKeyFromUsername(user.username);
    return done(null, key);
  });

  passport.deserializeUser((key: string | number, done) => {
    const user = db.getUserByKey(key);
    return done(null, user);
  });
}
