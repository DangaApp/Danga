// External Libraries
import express from "express";
import { Request, Response } from "express";
import bodyParser from "body-parser";
import * as dotenv from "dotenv";
import path from "path";

// Configs
import * as expressConfig from "./lib/config/express.config.json";

// Routes
// import * as adminRouter from "./lib/routes/admin.routes";
import * as mangaRouter from "./lib/routes/manga.routes";
// import * as downloadRouter from "./lib/routes/download.routes";
// import * as userRouter from "./lib/routes/user.routes";

// Middleware
// const authMiddleware = require("./lib/middleware/authentication.middleware");

// dotenv config
dotenv.config({ path: path.resolve(process.cwd(), "src/lib/config/.env") });

// Scheduler
import { Tasks } from "./lib/utils/scheduler/Tasks";
const tasks = Tasks.getInstance();
tasks.createTaskJobs();

// Express Config
const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

// Express Routes with no auth needed
app.get("/api", (req: Request, res: Response) => res.send("The backend is online!"));
// app.use("/api/users", usersRouter);

// Use the authentication middleware
// app.use(authMiddleware.authenticateToken);

// Express Routes that need auth
// app.use("/api/admin", adminRouter.router);
app.use("/api/manga", mangaRouter.router);
// app.use("/api/downloads", downloadsRouter.router);

// Start Express App
app.listen(expressConfig.port, expressConfig.host, () => console.log(`Running on port ${expressConfig.port}`));
