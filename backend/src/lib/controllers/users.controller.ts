import bcrypt from "bcrypt";
import { Response, Request } from "express";
import passport from "passport";

import UserDB from "../providers/users.database";
import { Logger } from "../utils/Logger";

export async function register(req: Request, res: Response) {
  const db = UserDB.getInstance();
  try {
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    let created = db.addUser(req.body.name, hashedPassword);

    if (created) {
      res.sendStatus(200);
    } else {
      res.status(409).send("Username already exists");
    }
  } catch (err) {
    Logger.error(err, "registerController");
  }
}

export function login(req: Request, res: Response) {
  passport.authenticate("local", {
    successMessage: "Login successful",
    failureMessage: "Password incorrect",
  });
}

export function logout(req: Request, res: Response) {
  req.logout((err) => Logger.error("User failed to logout", "logout"));
  res.status(200).send("Successfully logged out");
}
