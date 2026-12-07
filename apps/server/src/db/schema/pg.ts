import {
  pgTable,
  text,
  integer,
  bigint,
  boolean,
  doublePrecision,
  uniqueIndex,
  index,
} from 'drizzle-orm/pg-core';

export const series = pgTable(
  'series',
  {
    id: text('id').primaryKey(),
    mangadexId: text('mangadex_id'),
    title: text('title').notNull(),
    sortTitle: text('sort_title').notNull(),
    altTitlesJson: text('alt_titles_json').notNull(),
    description: text('description').notNull(),
    status: text('status').notNull(),
    year: integer('year'),
    authorsJson: text('authors_json').notNull(),
    artistsJson: text('artists_json').notNull(),
    tagsJson: text('tags_json').notNull(),
    demographic: text('demographic'),
    contentRating: text('content_rating'),
    originalLanguage: text('original_language'),
    coverUrl: text('cover_url'),
    coverPath: text('cover_path'),
    rootFolder: text('root_folder').notNull(),
    folderName: text('folder_name').notNull(),
    monitored: boolean('monitored').notNull(),
    monitorMode: text('monitor_mode').notNull(),
    preferredLanguage: text('preferred_language').notNull(),
    preferredSource: text('preferred_source'),
    lastSyncedAt: text('last_synced_at'),
    createdAt: text('created_at').notNull(),
    updatedAt: text('updated_at').notNull(),
  },
  (table) => [
    uniqueIndex('series_mangadex_id_idx').on(table.mangadexId),
    index('series_sort_title_idx').on(table.sortTitle),
  ],
);

export const seriesSources = pgTable(
  'series_sources',
  {
    id: text('id').primaryKey(),
    seriesId: text('series_id')
      .notNull()
      .references(() => series.id, { onDelete: 'cascade' }),
    provider: text('provider').notNull(),
    externalId: text('external_id').notNull(),
    externalUrl: text('external_url').notNull(),
    title: text('title').notNull(),
    priority: integer('priority').notNull(),
    enabled: boolean('enabled').notNull(),
    lastCheckedAt: text('last_checked_at'),
    createdAt: text('created_at').notNull(),
  },
  (table) => [
    uniqueIndex('series_sources_series_provider_ext_idx').on(
      table.seriesId,
      table.provider,
      table.externalId,
    ),
    index('series_sources_series_id_idx').on(table.seriesId),
  ],
);

export const chapters = pgTable(
  'chapters',
  {
    id: text('id').primaryKey(),
    seriesId: text('series_id')
      .notNull()
      .references(() => series.id, { onDelete: 'cascade' }),
    chapterNumber: text('chapter_number').notNull(),
    chapterSort: doublePrecision('chapter_sort').notNull(),
    volumeNumber: text('volume_number'),
    title: text('title'),
    language: text('language').notNull(),
    scanlationGroup: text('scanlation_group'),
    sourceProvider: text('source_provider'),
    externalChapterId: text('external_chapter_id'),
    externalUrl: text('external_url'),
    publishedAt: text('published_at'),
    monitored: boolean('monitored').notNull(),
    status: text('status').notNull(),
    filePath: text('file_path'),
    fileSize: bigint('file_size', { mode: 'number' }),
    pageCount: integer('page_count'),
    errorMessage: text('error_message'),
    downloadedAt: text('downloaded_at'),
    createdAt: text('created_at').notNull(),
    updatedAt: text('updated_at').notNull(),
  },
  (table) => [
    uniqueIndex('chapters_series_lang_num_idx').on(
      table.seriesId,
      table.language,
      table.chapterNumber,
    ),
    index('chapters_series_sort_idx').on(table.seriesId, table.chapterSort),
    index('chapters_status_monitored_idx').on(table.status, table.monitored),
  ],
);

export const downloadJobs = pgTable(
  'download_jobs',
  {
    id: text('id').primaryKey(),
    seriesId: text('series_id')
      .notNull()
      .references(() => series.id, { onDelete: 'cascade' }),
    chapterId: text('chapter_id')
      .notNull()
      .references(() => chapters.id, { onDelete: 'cascade' }),
    provider: text('provider').notNull(),
    status: text('status').notNull(),
    progress: integer('progress').notNull(),
    totalPages: integer('total_pages'),
    downloadedPages: integer('downloaded_pages').notNull(),
    attempts: integer('attempts').notNull(),
    maxAttempts: integer('max_attempts').notNull(),
    errorMessage: text('error_message'),
    startedAt: text('started_at'),
    finishedAt: text('finished_at'),
    createdAt: text('created_at').notNull(),
    updatedAt: text('updated_at').notNull(),
  },
  (table) => [
    index('download_jobs_status_created_idx').on(table.status, table.createdAt),
    index('download_jobs_chapter_id_idx').on(table.chapterId),
  ],
);

export const settings = pgTable('settings', {
  key: text('key').primaryKey(),
  valueJson: text('value_json').notNull(),
  updatedAt: text('updated_at').notNull(),
});

export const activityLogs = pgTable(
  'activity_logs',
  {
    id: text('id').primaryKey(),
    eventType: text('event_type').notNull(),
    level: text('level').notNull(),
    message: text('message').notNull(),
    seriesId: text('series_id'),
    chapterId: text('chapter_id'),
    metadataJson: text('metadata_json'),
    createdAt: text('created_at').notNull(),
  },
  (table) => [index('activity_logs_created_at_idx').on(table.createdAt)],
);
