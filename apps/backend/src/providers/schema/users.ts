import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const usersTable = sqliteTable("users", {
  id: integer().primaryKey(),
  username: text().notNull(),
  password: text().notNull(),
  passwordChangeRequired: integer({ mode: "boolean" }).notNull(),
});

export interface IUser {
  id: number;
  username: string;
  password: string;
  passwordChangeRequired: boolean;
}

export const userTokensTable = sqliteTable("user_tokens", {
  username: text().notNull(),
  refreshToken: text().primaryKey(),
  deviceId: text().notNull(),
  createdAt: integer({ mode: "timestamp" }).default(sql`CURRENT_TIMESTAMP`),
});

export interface IUserToken {
  username: string;
  refreshToken: string;
  deviceId: string;
  createdAt: Date | null;
}
