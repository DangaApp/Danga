import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const downloadsTable = sqliteTable("downloads", {
  id: integer().primaryKey({ autoIncrement: true }),
  mangaId: text().notNull(),
  sourceMangaId: text().notNull(),
  source: text().notNull(),
  chapterNumber: integer().notNull(),
  volumeNumber: integer(),
  pageNumber: integer().notNull(),
  imageLink: text().notNull(),
  downloadLocation: text().notNull(),
  state: text({ enum: ["queued", "downloading", "downloaded", "imported", "failed", "cancelled"] }).notNull(),
  addedOn: integer({ mode: "timestamp" }),
  queuedOn: integer({ mode: "timestamp" }),
  downloadingOn: integer({ mode: "timestamp" }),
  downloadedOn: integer({ mode: "timestamp" }),
  importedOn: integer({ mode: "timestamp" }),
  failedOn: integer({ mode: "timestamp" }),
  cancelledOn: integer({ mode: "timestamp" }),
});

export interface IDownload {
  id: number;
  mangaId: string;
  sourceMangaId: string;
  source: string;
  chapterNumber: number;
  volumeNumber: number | null;
  pageNumber: number;
  imageLink: string;
  downloadLocation: string;
  state: DownloadState;
  queuedOn: Date | null;
  downloadingOn: Date | null;
  downloadedOn: Date | null;
  importedOn: Date | null;
  failedOn: Date | null;
  cancelledOn: Date | null;
}

export type DownloadState = "queued" | "downloading" | "downloaded" | "imported" | "failed" | "cancelled";
