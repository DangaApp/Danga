import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import path from "path";

const client = createClient({
  url: `file:${path.join(__dirname, "../../db/danga.db")}`,
});

export const db = drizzle({ client: client, casing: "snake_case" });
