import { defineConfig } from "drizzle-kit";

export default defineConfig({
  out: "./drizzle",
  schema: "./src/providers/schema",
  dialect: "sqlite",
  dbCredentials: {
    url: "./db/danga.db",
  },
  casing: "snake_case",
});
