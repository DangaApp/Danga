import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const usersTable = sqliteTable("users", {
  username: text().primaryKey(),
  password: text().notNull(),
  role: text({ enum: ["admin", "user"] }).notNull(),
  createdAt: integer({ mode: "timestamp" }).default(sql`CURRENT_TIMESTAMP`),
});

export interface IUser {
  username: string;
  password: string;
  role: USER_ROLE;
  createdAt: Date;
}

export type USER_ROLE = "admin" | "user";
