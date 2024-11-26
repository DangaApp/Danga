import { handler } from "../handlers/ExceptionHandler";

process.on("unhandledRejection", (err) => {
  throw err;
});

process.on("uncaughtException", (err) => {
  handler.handleError(err);
});
