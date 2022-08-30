// External Libraries
import express from "express";
import { Request, Response } from "express";
import bodyParser from "body-parser";

// Configs
import * as expressConfig from "./lib/config/express.config.json";

// Routes
import 
const adminRouter = require("./lib/routes/admin.routes");
const mangaRouter = require("./lib/routes/manga.routes");
const downloadsRouter = require("./lib/routes/downloads.routes");
const usersRouter = require("./lib/routes/users.routes");

// Middleware
const authMiddleware = require("./lib/middleware/authentication.middleware");

// Providers
import { Database } from "./lib/providers/Database";

// Express Config
const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

// Express Routes with no auth needed
app.get("/api", (req: Request, res: Response) => res.send("The backend is online!"));
app.use("/api/users", usersRouter);

// Use the authentication middleware
app.use(authMiddleware.authenticateToken);

// Express Routes that need auth
app.use("/api/admin", adminRouter);
app.use("/api/manga", mangaRouter);
app.use("/api/downloads", downloadsRouter);

// Start Express App
app.listen(expressConfig.port, expressConfig.host, () => console.log(`Running on port ${expressConfig.port}`));
