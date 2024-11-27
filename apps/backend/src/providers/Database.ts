import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import path from "path";
import { logger } from "../utils/logger";
import { Logger } from "drizzle-orm";

const client = createClient({
  url: `file:${path.join(__dirname, "../../db/danga.db")}`,
});

function getCustomLogger(): Logger | undefined {
  if (process.env.NODE_ENV !== "production") {
    return {
      logQuery: (query, params) => {
        logger.info({ query, params }, "Executing query");
      },
    };
  }
  return undefined;
}

export const db = drizzle({
  client: client,
  casing: "snake_case",
  logger: getCustomLogger(),
});
