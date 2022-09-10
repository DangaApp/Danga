import { Response, Request } from "express";
import bcrypt from "bcrypt";

import UsersDB from "../providers/users.database";
import { Logger } from "../utils/Logger";
import JsonResponse from "../models/JsonResponse";
import * as constants from "../config/constants.config.json";
import { ROLES } from "../config/authentication.config.json";

const usersDb = UsersDB.getInstance();

export async function register(req: Request, res: Response) {
  const db = UsersDB.getInstance();
  // TODO: Add validation for the username (needs to start with a letter, case insensitive)
  // TODO: Add validation for the password (needs to be a certain length)
  try {
    const username: string = req.body.username;
    const password: string = req.body.password;
    const permissions: Array<number> = req.body.permissions;

    // Hash the password
    const hashedPassword = await bcrypt.hash(password.toString(), 10);

    // Create the user
    let isCreated = db.addUser(username, hashedPassword, permissions);
    if (isCreated) {
      return res.json(new JsonResponse(true, constants.userCreated));
    } else {
      return res.json(new JsonResponse(false, constants.userExists));
    }
  } catch (err) {
    Logger.error(err, "userRegister");
  }
}

export async function login(req: Request, res: Response) {
  res.json(new JsonResponse(true, constants.loginSuccess));
}

export function logout(req: Request, res: Response) {
  req.logOut((err) => {
    if (err) {
      Logger.error(err?.message, "userLogout");
      res.status(400);
      res.json(new JsonResponse(false, constants.logoutSuccess));
      return;
    }
    res.json(new JsonResponse(false, constants.logoutSuccess));
  });
}

export function getRoles(req: Request, res: Response) {
  res.json(new JsonResponse(true, { roles: ROLES }));
}
