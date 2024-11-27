import { sql } from "drizzle-orm";
import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const watchedTable = sqliteTable("watched", {
  id: text().primaryKey(),
  title: text().notNull(),
  addedOn: integer({ mode: "timestamp" }).default(sql`CURRENT_TIMESTAMP`),
});

export interface IWatched {
  id: string;
  title: string;
  addedOn: Date | null;
}

export const watchedHistoryTable = sqliteTable("watched_history", {
  id: integer().primaryKey({ autoIncrement: true }),
  mangaId: text()
    .notNull()
    .references(() => watchedTable.id),
  volumeId: text().references(() => monitoredVolumesTable.id),
  chapterId: text().references(() => monitoredChaptersTable.id),
  modifiedOn: integer({ mode: "timestamp" }).default(sql`CURRENT_TIMESTAMP`),
  modifyType: text({
    enum: ["start_watching", "stop_watching", "monitor_chapter", "monitor_volume", "unmonitor_chapter", "unmonitor_volume"],
  }).notNull(),
  volume: integer(),
  chapter: integer(),
});

export interface IWatchedHistory {
  id: number;
  mangaId: string;
  volumeId: string | null;
  chapterId: string | null;
  modifiedOn: Date | null;
  modifyType: ModifyType;
  volume: number | null;
  chapter: number | null;
}

export type ModifyType = "start_watching" | "stop_watching" | "monitor_chapter" | "monitor_volume" | "unmonitor_chapter" | "unmonitor_volume";

export const monitoredVolumesTable = sqliteTable("monitored_volumes", {
  id: text().primaryKey(),
  mangaId: text()
    .notNull()
    .references(() => watchedTable.id),
  volume: integer().notNull(),
});

export interface IMonitoredVolume {
  id: string;
  mangaId: string;
  volume: number;
}

export const monitoredChaptersTable = sqliteTable("monitored_chapters", {
  id: text().primaryKey(),
  mangaId: text()
    .notNull()
    .references(() => watchedTable.id),
  chapter: integer().notNull(),
});

export interface IMonitoredChapter {
  id: string;
  mangaId: string;
  chapter: number;
}
