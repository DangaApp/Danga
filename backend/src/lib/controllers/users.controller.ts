// TODO: Refactor

// import { Response, Request } from "express";
// import jwt from "jsonwebtoken";
// import bcrypt from "bcrypt";

// import { UserDB } from "../providers/users.database";
// import * as jwtConfig from "../config/authentication.config.json";

// /**
//  * Controller authenticating as a user
//  * @param req - The http request
//  * @param res - The http response
//  */
// export const login = async (req: Request, res: Response) => {
//   const username = req.body.username;
//   const plainPassword = req.body.password;

//   const user = UserDB.getUser(username);
//   if (user == null) {
//     return res.status(400).send("User/Password incorrect");
//   }

//   try {
//     if (!(await bcrypt.compare(plainPassword, user.hashedPassword))) {
//       return res.status(400).send("User/Password incorrect");
//     }
//   } catch {
//     return res.sendStatus(500);
//   }

//   const accessToken = jwt.sign(user, jwtConfig.ACCESS_TOKEN_SECRET);
//   res.json({ accessToken: accessToken });
//   return;
// };

// /**
//  * Controller for logging out of a user.
//  * @param req - The http request
//  * @param res - The http response
//  */
// export const logout = (req: Request, res: Response) => {};

// /**
//  * Controller for signing up a new user.
//  * @param req - The http request
//  * @param res - The http response
//  */
// export const signup = async (req: Request, res: Response) => {
//   const username = req.body.username;
//   console.log(`New User: ${username}`);
//   if (UserDB.isUser(username)) {
//     res.status(400).send("User already exists");
//     return;
//   }
//   const plainPassword = req.body.password;
//   console.log(`New password: ${plainPassword}`);

//   const hashedPassword = await bcrypt.hash(plainPassword, 10);

//   UserDB.addUser(username, hashedPassword, [jwtConfig.ROLES.USER]);
//   res.status(200).send("Account Created");
// };
