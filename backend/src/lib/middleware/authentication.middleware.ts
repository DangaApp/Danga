// TODO: Refactor
// import jwt from "jsonwebtoken";
// import { RequestHandler } from "express";

// import * as authConfig from "../config/authentication.config.json";

// export const authenticateToken: RequestHandler = (req, res, next) => {
//   const token = req.header("Authorization");

//   if (token == null) {
//     return res.status(401).send("Access Denied");
//   }

//   jwt.verify(token, authConfig.ACCESS_TOKEN_SECRET, (err: any, user: any) => {
//     if (err) {
//       return res.status(400).send("Invalid token");
//     }

//     req.user = user;
//     next();
//   });
// };

// export const verifyPerms = (...allowedPerms: Array<number>): RequestHandler => {
//   return (req, res, next) => {
//     const permsArray = [...allowedPerms];
//     const token = req.header("Authorization");

//     const user = jwt.decode(token, authConfig.ACCESS_TOKEN_SECRET);
//     const userPerms = user.permissions;

//     for (let i = 0; i <= permsArray.length; i++) {
//       if (!userPerms.includes(permsArray[i])) {
//         return res.status(401).send("Access Denied");
//       }
//     }

//     next();
//   };
// };
