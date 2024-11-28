import { sql } from "drizzle-orm";
import { sqliteTable, text, integer, blob } from "drizzle-orm/sqlite-core";

export const monitoredMangaTable = sqliteTable("monitored_manga", {
  id: text().primaryKey(),
  title: text().notNull(),
  author: text().notNull(),
  genre: text().notNull(),
  coverImage: blob().notNull(),
  addedOn: integer({ mode: "timestamp" }).default(sql`CURRENT_TIMESTAMP`),
});

export interface IMonitoredManga {
  id: string;
  title: string;
  author: string;
  genre: string;
  coverImage: Buffer | unknown;
  addedOn: Date | null;
}

export const monitoredHistoryTable = sqliteTable("monitored_history", {
  id: integer().primaryKey({ autoIncrement: true }),
  mangaId: text()
    .notNull()
    .references(() => monitoredMangaTable.id),
  volumeId: text().references(() => monitoredVolumesTable.id),
  chapterId: text().references(() => monitoredChaptersTable.id),
  modifiedOn: integer({ mode: "timestamp" }).default(sql`CURRENT_TIMESTAMP`),
  modifyType: text({
    enum: ["monitor_manga", "unmonitor_manga", "monitor_chapter", "unmonitor_chapter", "monitor_volume", "unmonitor_volume"],
  }).notNull(),
  volume: integer(),
  chapter: integer(),
});

export interface IMonitoredHistory {
  id: number;
  mangaId: string;
  volumeId: string | null;
  chapterId: string | null;
  modifiedOn: Date | null;
  modifyType: ModifyType;
  volume: number | null;
  chapter: number | null;
}

export type ModifyType = "monitor_manga" | "unmonitor_manga" | "monitor_chapter" | "unmonitor_chapter" | "monitor_volume" | "unmonitor_volume";

export const monitoredVolumesTable = sqliteTable("monitored_volumes", {
  id: text().primaryKey(),
  mangaId: text()
    .notNull()
    .references(() => monitoredMangaTable.id),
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
    .references(() => monitoredMangaTable.id),
  chapter: integer().notNull(),
});

export interface IMonitoredChapter {
  id: string;
  mangaId: string;
  chapter: number;
}
