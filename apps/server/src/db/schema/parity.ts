import type * as sqliteSchema from './sqlite.js';
import type * as pgSchema from './pg.js';

type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;

type Assert<T extends true> = T;

type _SeriesSelectParity = Assert<
  Equal<typeof sqliteSchema.series.$inferSelect, typeof pgSchema.series.$inferSelect>
>;
type _SeriesInsertParity = Assert<
  Equal<typeof sqliteSchema.series.$inferInsert, typeof pgSchema.series.$inferInsert>
>;

type _SourcesSelectParity = Assert<
  Equal<typeof sqliteSchema.seriesSources.$inferSelect, typeof pgSchema.seriesSources.$inferSelect>
>;
type _SourcesInsertParity = Assert<
  Equal<typeof sqliteSchema.seriesSources.$inferInsert, typeof pgSchema.seriesSources.$inferInsert>
>;

type _ChaptersSelectParity = Assert<
  Equal<typeof sqliteSchema.chapters.$inferSelect, typeof pgSchema.chapters.$inferSelect>
>;
type _ChaptersInsertParity = Assert<
  Equal<typeof sqliteSchema.chapters.$inferInsert, typeof pgSchema.chapters.$inferInsert>
>;

type _JobsSelectParity = Assert<
  Equal<typeof sqliteSchema.downloadJobs.$inferSelect, typeof pgSchema.downloadJobs.$inferSelect>
>;
type _JobsInsertParity = Assert<
  Equal<typeof sqliteSchema.downloadJobs.$inferInsert, typeof pgSchema.downloadJobs.$inferInsert>
>;

type _SettingsSelectParity = Assert<
  Equal<typeof sqliteSchema.settings.$inferSelect, typeof pgSchema.settings.$inferSelect>
>;
type _SettingsInsertParity = Assert<
  Equal<typeof sqliteSchema.settings.$inferInsert, typeof pgSchema.settings.$inferInsert>
>;

type _ActivitySelectParity = Assert<
  Equal<typeof sqliteSchema.activityLogs.$inferSelect, typeof pgSchema.activityLogs.$inferSelect>
>;
type _ActivityInsertParity = Assert<
  Equal<typeof sqliteSchema.activityLogs.$inferInsert, typeof pgSchema.activityLogs.$inferInsert>
>;

export type SeriesRow = typeof sqliteSchema.series.$inferSelect;
export type NewSeriesRow = typeof sqliteSchema.series.$inferInsert;
export type SeriesSourceRow = typeof sqliteSchema.seriesSources.$inferSelect;
export type NewSeriesSourceRow = typeof sqliteSchema.seriesSources.$inferInsert;
export type ChapterRow = typeof sqliteSchema.chapters.$inferSelect;
export type NewChapterRow = typeof sqliteSchema.chapters.$inferInsert;
export type DownloadJobRow = typeof sqliteSchema.downloadJobs.$inferSelect;
export type NewDownloadJobRow = typeof sqliteSchema.downloadJobs.$inferInsert;
export type SettingRow = typeof sqliteSchema.settings.$inferSelect;
export type ActivityLogRow = typeof sqliteSchema.activityLogs.$inferSelect;
export type NewActivityLogRow = typeof sqliteSchema.activityLogs.$inferInsert;
