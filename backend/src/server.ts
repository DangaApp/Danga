/* -------------------------------------------------------------------------- */
/*                             External Libraries                             */
/* -------------------------------------------------------------------------- */
import express from "express";
import { Request, Response } from "express";
import bodyParser from "body-parser";
import * as dotenv from "dotenv";
import path from "path";
import passport from "passport";
import session from "express-session";

/* -------------------------------------------------------------------------- */
/*                                    Utils                                   */
/* -------------------------------------------------------------------------- */
import { Logger } from "./lib/utils/Logger";

/* -------------------------------------------------------------------------- */
/*                                 Exceptions                                 */
/* -------------------------------------------------------------------------- */
import { MissingAccessTokenSecretException } from "./lib/exceptions/GeneralExceptions";

/* -------------------------------------------------------------------------- */
/*                                   Configs                                  */
/* -------------------------------------------------------------------------- */
import * as expressConfig from "./lib/config/express.config.json";

/* -------------------------------------------------------------------------- */
/*                                 Middleware                                 */
/* -------------------------------------------------------------------------- */
import LoggerMiddleware from "./lib/middleware/logger.middleware";
const loggerMiddleware = LoggerMiddleware.getInstance();

import AuthMiddleware from "./lib/middleware/auth.middleware";
const authMiddleware = AuthMiddleware.getInstance();
authMiddleware.initialize(passport);

/* -------------------------------------------------------------------------- */
/*                                dotenv config                               */
/* -------------------------------------------------------------------------- */
dotenv.config({ path: path.resolve(process.cwd(), "src/lib/config/.env") });

/* -------------------------------------------------------------------------- */
/*                                  Scheduler                                 */
/* -------------------------------------------------------------------------- */
import { Tasks } from "./lib/utils/scheduler/Tasks";
const tasks = Tasks.getInstance();
tasks.createTaskJobs();

/* -------------------------------------------------------------------------- */
/*                               Express Config                               */
/* -------------------------------------------------------------------------- */
const app = express();
app.use(loggerMiddleware.expressLogger);
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

/* -------------------------------------------------------------------------- */
/*                           Express passport config                          */
/* -------------------------------------------------------------------------- */
if (process.env.ACCESS_TOKEN_SECRET) {
  app.use(session({ secret: process.env.ACCESS_TOKEN_SECRET, resave: false, saveUninitialized: false }));
} else {
  throw new MissingAccessTokenSecretException();
}

app.use(passport.initialize());
app.use(passport.session());

/* -------------------------------------------------------------------------- */
/*                               Express Routes                               */
/* -------------------------------------------------------------------------- */
// import * as adminRouter from "./lib/routes/admin.routes";
import * as mangaRouter from "./lib/routes/manga.routes";
// import * as downloadRouter from "./lib/routes/download.routes";
import * as userRouter from "./lib/routes/users.routes";

app.get("/api", (req: Request, res: Response) => res.send("The backend is online!"));
app.use("/api/auth", userRouter.router);
// app.use("/api/admin", adminRouter.router);
app.use("/api/manga", mangaRouter.router);
// app.use("/api/downloads", downloadsRouter.router);

/* -------------------------------------------------------------------------- */
/*                              Start Express App                             */
/* -------------------------------------------------------------------------- */
app.listen(expressConfig.port, expressConfig.host, () => Logger.info(`Running on port ${expressConfig.port}`, "express"));
