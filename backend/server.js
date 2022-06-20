"use strict";

// External Libraries
const express = require("express");
const bodyParser = require("body-parser");

// Configs
const expressConfig = require("./src/config/express.config.json");

// Routes
const adminRouter = require("./src/routes/admin.routes");
const mangaRouter = require("./src/routes/manga.routes");
const downloadsRouter = require("./src/routes/downloads.routes");
const usersRouter = require("./src/routes/users.routes");

// Middleware
const authMiddleware = require("./src/middleware/authentication.middleware");

// Express Config
const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

// Express Routes with no auth needed
app.get("/api", (req, res) => res.send("The backend is online!"));
app.use("/api/users", usersRouter);

// Use the authentication middleware
app.use(authMiddleware.authenticateToken);

// Express Routes that need auth
app.use("/api/admin", adminRouter);
app.use("/api/manga", mangaRouter);
app.use("/api/downloads", downloadsRouter);

// Start Express App
app.listen(expressConfig.port, expressConfig.host, () => console.log(`Running on port ${expressConfig.port}`));
