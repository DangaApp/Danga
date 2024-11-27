import { sql } from "drizzle-orm";
import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const settingsTable = sqliteTable("settings", {
  key: text().primaryKey(),
  value: text().notNull(),
});

export interface ISettings {
  id: number;
  key: string;
  value: string;
}

export const settingsHistoryTable = sqliteTable("settings_history", {
  id: integer().primaryKey({ autoIncrement: true }),
  key: text()
    .notNull()
    .references(() => settingsTable.key),
  oldValue: text(),
  newValue: text().notNull(),
  modifiedOn: integer({ mode: "timestamp" }).default(sql`CURRENT_TIMESTAMP`),
});

export interface ISettingsHistory {
  id: number;
  key: string;
  oldValue: string | null;
  newValue: string;
  modifiedOn: Date | null;
}
