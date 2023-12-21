import { Response, Request } from "express";
import bcrypt from "bcrypt";

import UsersDB from "../providers/users.database";
import Stumper from "stumper";
import JsonResponse from "../models/JsonResponse";
import * as constants from "../config/constants.config.json";
import { ROLES } from "../config/authentication.config.json";
import { UsernameValidation, PasswordValidation, ValidationError } from "../validation/Validation";

export async function register(req: Request, res: Response) {
  const db = UsersDB.getInstance();
  try {
    const username: string = req.body.username;
    const password: string = req.body.password;
    const permissions: Array<number> = req.body.permissions;

    const validationErrors: Array<Array<ValidationError>> = [];
    const usernameErrors = new UsernameValidation().validate(username);
    if (usernameErrors.length > 0) {
      validationErrors.push(usernameErrors);
    }
    const passwordErrors = new PasswordValidation().validate(password);
    if (usernameErrors.length > 0) {
      validationErrors.push(passwordErrors);
    }

    if (validationErrors.length > 0) {
      return res.status(400).json(new JsonResponse(false, validationErrors, "Failed to register new account!"));
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password.toString(), 10);

    // Create the user
    const isCreated = db.addUser(username.toLowerCase(), hashedPassword, permissions);
    if (isCreated) {
      return res.json(new JsonResponse(true, constants.userCreated));
    } else {
      return res.status(400).json(new JsonResponse(false, constants.userExists));
    }
  } catch (err) {
    Stumper.error(err, "userRegister");
  }
}

export async function login(req: Request, res: Response) {
  res.json(new JsonResponse(true, constants.loginSuccess));
}

export function logout(req: Request, res: Response) {
  req.logOut((err) => {
    if (err) {
      Stumper.error(err?.message, "userLogout");
      res.status(400);
      res.json(new JsonResponse(false, constants.logoutError));
      return;
    }
    res.json(new JsonResponse(true, constants.logoutSuccess));
  });
}

export function getRoles(req: Request, res: Response) {
  res.json(new JsonResponse(true, { roles: ROLES }));
}

export async function changePassword(req: Request, res: Response) {
  const db = UsersDB.getInstance();
  const { username, newPassword } = req.body;
  const result = db.changePasswordByUsername(username, await bcrypt.hash(newPassword, 10));
  if (result) {
    return res.json(new JsonResponse(true, `Password changed for user: ${username}`));
  }
  return res.status(401).json(new JsonResponse(false, `No user found with the username: ${username}`));
}

export function changePermissions(req: Request, res: Response) {
  const db = UsersDB.getInstance();
  const { username, newPermissions } = req.body;
  const result = db.changePermissions(username, newPermissions);
  if (result) {
    return res.json(new JsonResponse(true, `Permissions changed for user: ${username}`));
  }
  return res.json(new JsonResponse(false, `No user found with the username: ${username}`));
}

export function removeUser(req: Request, res: Response) {
  const db = UsersDB.getInstance();
  const username = req.body.username;
  const result = db.removeUser(username);
  if (result) {
    return res.json(new JsonResponse(true, "User has been removed"));
  }
  return res.json(new JsonResponse(false, `No user found with the username: ${username}`));
}
