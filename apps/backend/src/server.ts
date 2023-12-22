/* -------------------------------------------------------------------------- */
/*                             External Libraries                             */
/* -------------------------------------------------------------------------- */
import express from 'express';
import session from 'express-session';
import { Request, Response } from 'express';
import bodyParser from 'body-parser';
import * as dotenv from 'dotenv';
import path from 'path';
import passport from 'passport';
import fileUpload from 'express-fileupload';
import cors, { CorsOptions } from 'cors';

/* -------------------------------------------------------------------------- */
/*                                 Exceptions                                 */
/* -------------------------------------------------------------------------- */
import { MissingAccessTokenSecretException } from './lib/exceptions/GeneralExceptions';

/* -------------------------------------------------------------------------- */
/*                                   Configs                                  */
/* -------------------------------------------------------------------------- */
import * as expressConfig from './lib/config/express.config.json';

/* -------------------------------------------------------------------------- */
/*                                 Middleware                                 */
/* -------------------------------------------------------------------------- */
import LoggerMiddleware from './lib/middleware/logger.middleware';
const loggerMiddleware = LoggerMiddleware.getInstance();

/* -------------------------------------------------------------------------- */
/*                                dotenv config                               */
/* -------------------------------------------------------------------------- */
if (process.env.DOCKER != 'true') {
  dotenv.config({ path: path.resolve(process.cwd(), 'src/lib/config/.env') });
}

/* -------------------------------------------------------------------------- */
/*                                 Log Config                                 */
/* -------------------------------------------------------------------------- */
import Stumper, { LOG_LEVEL } from 'stumper';
Stumper.setConfig({ logLevel: LOG_LEVEL.ALL });

/* -------------------------------------------------------------------------- */
/*                                 Log Rotator                                */
/* -------------------------------------------------------------------------- */
import SettingsDB from './lib/providers/settings.database';
import fileStreamRotator from 'file-stream-rotator';

// Only rotate the logs if the os is linux and the process is running in a docker container
if (process.platform === 'linux' && process.env.DOCKER == 'true') {
  const db = SettingsDB.getInstance();
  const maxLogs = db.getLogsToKeep();

  fileStreamRotator.getStream({
    filename: '/logs/danga-%DATE%.log',
    frequency: 'daily',
    verbose: true,
    date_format: 'YYYY-MM-DD',
    maxlogs: maxLogs,
    auditFile: '/logs',
  });
}

/* -------------------------------------------------------------------------- */
/*                                  Scheduler                                 */
/* -------------------------------------------------------------------------- */
import { Tasks } from './lib/utils/scheduler/Tasks';
const tasks = Tasks.getInstance();
tasks.createTaskJobs();

/* -------------------------------------------------------------------------- */
/*                              Download Manager                              */
/* -------------------------------------------------------------------------- */
import DownloadManager from './lib/utils/downloader/DownloadManager';
DownloadManager.getInstance().startDownload();

/* -------------------------------------------------------------------------- */
/*                               Express Config                               */
/* -------------------------------------------------------------------------- */
const app = express();

// CORS
const corsWhitelist = [
  'http://192.168.1.3:5173',
  'http://192.168.1.3',
  'http://127.0.0.1',
  'http://localhost',
];
const corsOptions: CorsOptions = {
  origin: function (origin, callback) {
    if (!origin) {
      callback(null, true);
      return;
    }
    if (corsWhitelist.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error(`Not allowed by CORS: ${origin}`));
    }
  },
  optionsSuccessStatus: 200,
  methods: 'GET,POST,PATCH,DELETE',
  credentials: true,
};
app.use(cors(corsOptions));

// Logging middleware
app.use(loggerMiddleware.expressLogger);

app.use(fileUpload({ createParentPath: true }));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

if (process.env.ACCESS_TOKEN_SECRET) {
  app.use(
    session({
      secret: process.env.ACCESS_TOKEN_SECRET,
      resave: false,
      saveUninitialized: false,
      cookie: { maxAge: 60 * 60 * 1000 }, // 1 hour
    })
  );
} else {
  throw new MissingAccessTokenSecretException();
}

app.use(passport.initialize());
app.use(passport.session());

import passportConfig from './lib/config/passport';
passportConfig(passport);

/* -------------------------------------------------------------------------- */
/*                               Express Routes                               */
/* -------------------------------------------------------------------------- */
import * as adminRouter from './lib/routes/admin.routes';
import * as mangaRouter from './lib/routes/manga.routes';
import * as downloadsRouter from './lib/routes/downloads.routes';
import * as userRouter from './lib/routes/users.routes';
import * as settingsRouter from './lib/routes/settings.routes';
import * as debugRouter from './lib/routes/debug.routes';

import JsonResponse from './lib/models/JsonResponse';
import * as constants from './lib/config/constants.config.json';

// Frontend route
app.use(express.static(path.join(__dirname, 'public_flutter')));

// Backend routes
app.get('/api', (req: Request, res: Response) =>
  res.json(new JsonResponse(true, constants.backendOnline))
);
app.use('/api/auth', userRouter.router);
app.use('/api/admin', adminRouter.router);
app.use('/api/manga', mangaRouter.router);
app.use('/api/settings', settingsRouter.router);
app.use('/api/downloads', downloadsRouter.router);
app.use('/api/debug', debugRouter.router);

/* -------------------------------------------------------------------------- */
/*                              Start Express App                             */
/* -------------------------------------------------------------------------- */
app.listen(expressConfig.port, expressConfig.host, () =>
  Stumper.info(`Running on port ${expressConfig.port}`, 'express')
);
