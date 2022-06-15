"use strict";

// External Libraries
const express = require("express");
const bodyParser = require("body-parser");

// Configs
const expressConfig = require("./src/config/express.config.json");

// Routes
const systemRouter = require("./src/routes/system.routes");
const mangaRouter = require("./src/routes/manga.routes");
const downloadsRouter = require("./src/routes/downloads.routes");
const usersRouter = require("./src/routes/users.routes");

// Express Config
const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

// Express Routes
app.use("", systemRouter);
app.use("/manga", mangaRouter);
app.use("/downloads", downloadsRouter);
app.use("/users", usersRouter);

// Start Express App
app.listen(expressConfig.port, expressConfig.host, () => console.log(`Running on port ${expressConfig.port}`));
