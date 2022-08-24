"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// External Libraries
const express_1 = __importDefault(require("express"));
const body_parser_1 = __importDefault(require("body-parser"));
// Configs
// const expressConfig = require("./lib/config/express.config.json");
const expressConfig = __importStar(require("./lib/config/express.config.json"));
// Routes
const adminRouter = require("./lib/routes/admin.routes");
const mangaRouter = require("./lib/routes/manga.routes");
const downloadsRouter = require("./lib/routes/downloads.routes");
const usersRouter = require("./lib/routes/users.routes");
// Middleware
const authMiddleware = require("./lib/middleware/authentication.middleware");
// Express Config
const app = (0, express_1.default)();
app.use(body_parser_1.default.json());
app.use(body_parser_1.default.urlencoded({ extended: false }));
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
