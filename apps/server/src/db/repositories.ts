import { and, asc, desc, eq, inArray, sql } from 'drizzle-orm';
import type { BetterSQLite3Database } from 'drizzle-orm/better-sqlite3';
import type {
  ActivityLogDto,
  ChapterDto,
  ChapterStatus,
  DownloadJobDto,
  DownloadJobStatus,
  MonitorMode,
  SeriesDto,
  SeriesSourceDto,
  SeriesStatsDto,
  SeriesStatus,
  SeriesWithStatsDto,
  SourceProviderId,
  WantedChapterDto,
} from '@danga/shared';
import type { DbConnection } from './connection.js';
import * as pgSchema from './schema/pg.js';
import * as sqliteSchema from './schema/sqlite.js';
import type {
  ActivityLogRow,
  ChapterRow,
  DownloadJobRow,
  NewActivityLogRow,
  NewChapterRow,
  NewDownloadJobRow,
  NewSeriesRow,
  NewSeriesSourceRow,
  SeriesRow,
  SeriesSourceRow,
} from './schema/parity.js';

function parseStringArray(json: string): string[] {
  try {
    const parsed: unknown = JSON.parse(json);
    if (Array.isArray(parsed)) {
      return parsed.filter((x): x is string => typeof x === 'string');
    }
    return [];
  } catch {
    return [];
  }
}

export function mapSeriesRow(row: SeriesRow): SeriesDto {
  return {
    id: row.id,
    mangadexId: row.mangadexId,
    title: row.title,
    sortTitle: row.sortTitle,
    altTitles: parseStringArray(row.altTitlesJson),
    description: row.description,
    status: row.status as SeriesStatus,
    year: row.year,
    authors: parseStringArray(row.authorsJson),
    artists: parseStringArray(row.artistsJson),
    tags: parseStringArray(row.tagsJson),
    demographic: row.demographic,
    contentRating: row.contentRating,
    originalLanguage: row.originalLanguage,
    coverUrl: row.coverUrl,
    coverPath: row.coverPath,
    rootFolder: row.rootFolder,
    folderName: row.folderName,
    monitored: row.monitored,
    monitorMode: row.monitorMode as MonitorMode,
    preferredLanguage: row.preferredLanguage,
    preferredSource: (row.preferredSource as SourceProviderId | null) ?? null,
    lastSyncedAt: row.lastSyncedAt,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

export function mapSourceRow(row: SeriesSourceRow): SeriesSourceDto {
  return {
    id: row.id,
    seriesId: row.seriesId,
    provider: row.provider as SourceProviderId,
    externalId: row.externalId,
    externalUrl: row.externalUrl,
    title: row.title,
    priority: row.priority,
    enabled: row.enabled,
    lastCheckedAt: row.lastCheckedAt,
    createdAt: row.createdAt,
  };
}

export function mapChapterRow(row: ChapterRow): ChapterDto {
  return {
    id: row.id,
    seriesId: row.seriesId,
    chapterNumber: row.chapterNumber,
    chapterSort: row.chapterSort,
    volumeNumber: row.volumeNumber,
    title: row.title,
    language: row.language,
    scanlationGroup: row.scanlationGroup,
    sourceProvider: (row.sourceProvider as SourceProviderId | null) ?? null,
    externalChapterId: row.externalChapterId,
    externalUrl: row.externalUrl,
    publishedAt: row.publishedAt,
    monitored: row.monitored,
    status: row.status as ChapterStatus,
    filePath: row.filePath,
    fileSize: row.fileSize,
    pageCount: row.pageCount,
    errorMessage: row.errorMessage,
    downloadedAt: row.downloadedAt,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

export function mapJobRow(row: DownloadJobRow): DownloadJobDto {
  return {
    id: row.id,
    seriesId: row.seriesId,
    chapterId: row.chapterId,
    provider: row.provider as SourceProviderId,
    status: row.status as DownloadJobStatus,
    progress: row.progress,
    totalPages: row.totalPages,
    downloadedPages: row.downloadedPages,
    attempts: row.attempts,
    maxAttempts: row.maxAttempts,
    errorMessage: row.errorMessage,
    startedAt: row.startedAt,
    finishedAt: row.finishedAt,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

export function mapActivityRow(row: ActivityLogRow): ActivityLogDto {
  return {
    id: row.id,
    eventType: row.eventType,
    level: (row.level as 'info' | 'warn' | 'error') ?? 'info',
    message: row.message,
    seriesId: row.seriesId,
    chapterId: row.chapterId,
    metadataJson: row.metadataJson,
    createdAt: row.createdAt,
  };
}

export interface Repositories {
  dialect: 'sqlite' | 'postgresql';
  series: {
    listAll(): Promise<SeriesDto[]>;
    listAllWithStats(): Promise<SeriesWithStatsDto[]>;
    getById(id: string): Promise<SeriesDto | null>;
    getByMangadexId(mangadexId: string): Promise<SeriesDto | null>;
    insert(row: NewSeriesRow): Promise<SeriesDto>;
    update(id: string, patch: Partial<NewSeriesRow>): Promise<SeriesDto | null>;
    delete(id: string): Promise<boolean>;
    count(): Promise<number>;
  };
  sources: {
    listBySeries(seriesId: string): Promise<SeriesSourceDto[]>;
    getById(id: string): Promise<SeriesSourceDto | null>;
    upsert(row: NewSeriesSourceRow): Promise<SeriesSourceDto>;
    update(id: string, patch: Partial<NewSeriesSourceRow>): Promise<SeriesSourceDto | null>;
    delete(id: string): Promise<boolean>;
  };
  chapters: {
    listBySeries(seriesId: string): Promise<ChapterDto[]>;
    getById(id: string): Promise<ChapterDto | null>;
    getBySeriesLangNum(
      seriesId: string,
      language: string,
      chapterNumber: string,
    ): Promise<ChapterDto | null>;
    insert(row: NewChapterRow): Promise<ChapterDto>;
    update(id: string, patch: Partial<NewChapterRow>): Promise<ChapterDto | null>;
    listWanted(limit?: number): Promise<WantedChapterDto[]>;
    listMissingMonitoredBySeries(seriesId: string): Promise<ChapterDto[]>;
    getStatsForSeries(seriesId: string): Promise<SeriesStatsDto>;
    getCounts(): Promise<{ total: number; downloaded: number }>;
    recoverDownloadingChapters(): Promise<void>;
  };
  jobs: {
    listAll(limit?: number): Promise<DownloadJobDto[]>;
    getById(id: string): Promise<DownloadJobDto | null>;
    getActiveForChapter(chapterId: string): Promise<DownloadJobDto | null>;
    insert(row: NewDownloadJobRow): Promise<DownloadJobDto>;
    update(id: string, patch: Partial<NewDownloadJobRow>): Promise<DownloadJobDto | null>;
    listQueued(limit?: number): Promise<DownloadJobDto[]>;
    countPending(): Promise<number>;
    recoverStaleRunning(): Promise<number>;
    deleteFinished(): Promise<number>;
  };
  settings: {
    get(key: string): Promise<string | null>;
    getAll(): Promise<Record<string, string>>;
    set(key: string, valueJson: string, updatedAt: string): Promise<void>;
  };
  activity: {
    listRecent(limit?: number): Promise<ActivityLogDto[]>;
    insert(row: NewActivityLogRow): Promise<ActivityLogDto>;
  };
}

/**
 * Schema parity between sqliteSchema and pgSchema is enforced at compile time
 * by `src/db/schema/parity.ts`. Using a unified Drizzle DB interface inside
 * this module avoids duplicating every query across both dialects.
 */
type UnifiedDb = BetterSQLite3Database<typeof sqliteSchema>;

export function createRepositories(conn: DbConnection): Repositories {
  const db = conn.db as unknown as UnifiedDb;
  const t = (conn.dialect === 'postgresql' ? pgSchema : sqliteSchema) as unknown as typeof sqliteSchema;

  return {
    dialect: conn.dialect,

    series: {
      async listAll() {
        const rows = await db.select().from(t.series).orderBy(asc(t.series.sortTitle));
        return rows.map(mapSeriesRow);
      },

      async listAllWithStats() {
        const allSeries = await db.select().from(t.series).orderBy(asc(t.series.sortTitle));
        const allChapters = await db
          .select({
            seriesId: t.chapters.seriesId,
            monitored: t.chapters.monitored,
            status: t.chapters.status,
            fileSize: t.chapters.fileSize,
          })
          .from(t.chapters);

        const statsBySeries = new Map<string, SeriesStatsDto>();
        for (const s of allSeries) {
          statsBySeries.set(s.id, {
            totalChapters: 0,
            monitoredChapters: 0,
            downloadedChapters: 0,
            missingChapters: 0,
            queuedChapters: 0,
            failedChapters: 0,
            sizeOnDisk: 0,
          });
        }
        for (const ch of allChapters) {
          const st = statsBySeries.get(ch.seriesId);
          if (!st) continue;
          st.totalChapters += 1;
          if (ch.monitored) st.monitoredChapters += 1;
          if (ch.status === 'downloaded') {
            st.downloadedChapters += 1;
            st.sizeOnDisk += ch.fileSize ?? 0;
          } else if (ch.status === 'missing' && ch.monitored) {
            st.missingChapters += 1;
          } else if (ch.status === 'queued' || ch.status === 'downloading') {
            st.queuedChapters += 1;
          } else if (ch.status === 'failed') {
            st.failedChapters += 1;
          }
        }
        return allSeries.map((s) => ({
          ...mapSeriesRow(s),
          stats: statsBySeries.get(s.id)!,
        }));
      },

      async getById(id) {
        const rows = await db.select().from(t.series).where(eq(t.series.id, id)).limit(1);
        return rows[0] ? mapSeriesRow(rows[0]) : null;
      },

      async getByMangadexId(mangadexId) {
        const rows = await db
          .select()
          .from(t.series)
          .where(eq(t.series.mangadexId, mangadexId))
          .limit(1);
        return rows[0] ? mapSeriesRow(rows[0]) : null;
      },

      async insert(row) {
        const rows = await db.insert(t.series).values(row).returning();
        return mapSeriesRow(rows[0]!);
      },

      async update(id, patch) {
        const rows = await db.update(t.series).set(patch).where(eq(t.series.id, id)).returning();
        return rows[0] ? mapSeriesRow(rows[0]) : null;
      },

      async delete(id) {
        const rows = await db.delete(t.series).where(eq(t.series.id, id)).returning({ id: t.series.id });
        return rows.length > 0;
      },

      async count() {
        const rows = await db
          .select({ count: sql<number>`count(*)`.mapWith(Number) })
          .from(t.series);
        return rows[0]?.count ?? 0;
      },
    },

    sources: {
      async listBySeries(seriesId) {
        const rows = await db
          .select()
          .from(t.seriesSources)
          .where(eq(t.seriesSources.seriesId, seriesId))
          .orderBy(asc(t.seriesSources.priority), asc(t.seriesSources.createdAt));
        return rows.map(mapSourceRow);
      },

      async getById(id) {
        const rows = await db
          .select()
          .from(t.seriesSources)
          .where(eq(t.seriesSources.id, id))
          .limit(1);
        return rows[0] ? mapSourceRow(rows[0]) : null;
      },

      async upsert(row) {
        const rows = await db
          .insert(t.seriesSources)
          .values(row)
          .onConflictDoUpdate({
            target: [
              t.seriesSources.seriesId,
              t.seriesSources.provider,
              t.seriesSources.externalId,
            ],
            set: {
              externalUrl: row.externalUrl,
              title: row.title,
              priority: row.priority,
              enabled: row.enabled,
            },
          })
          .returning();
        return mapSourceRow(rows[0]!);
      },

      async update(id, patch) {
        const rows = await db
          .update(t.seriesSources)
          .set(patch)
          .where(eq(t.seriesSources.id, id))
          .returning();
        return rows[0] ? mapSourceRow(rows[0]) : null;
      },

      async delete(id) {
        const rows = await db
          .delete(t.seriesSources)
          .where(eq(t.seriesSources.id, id))
          .returning({ id: t.seriesSources.id });
        return rows.length > 0;
      },
    },

    chapters: {
      async listBySeries(seriesId) {
        const rows = await db
          .select()
          .from(t.chapters)
          .where(eq(t.chapters.seriesId, seriesId))
          .orderBy(desc(t.chapters.chapterSort), desc(t.chapters.createdAt));
        return rows.map(mapChapterRow);
      },

      async getById(id) {
        const rows = await db.select().from(t.chapters).where(eq(t.chapters.id, id)).limit(1);
        return rows[0] ? mapChapterRow(rows[0]) : null;
      },

      async getBySeriesLangNum(seriesId, language, chapterNumber) {
        const rows = await db
          .select()
          .from(t.chapters)
          .where(
            and(
              eq(t.chapters.seriesId, seriesId),
              eq(t.chapters.language, language),
              eq(t.chapters.chapterNumber, chapterNumber),
            ),
          )
          .limit(1);
        return rows[0] ? mapChapterRow(rows[0]) : null;
      },

      async insert(row) {
        const rows = await db.insert(t.chapters).values(row).returning();
        return mapChapterRow(rows[0]!);
      },

      async update(id, patch) {
        const rows = await db
          .update(t.chapters)
          .set(patch)
          .where(eq(t.chapters.id, id))
          .returning();
        return rows[0] ? mapChapterRow(rows[0]) : null;
      },

      async listWanted(limit = 250) {
        const rows = await db
          .select({
            chapter: t.chapters,
            seriesTitle: t.series.title,
          })
          .from(t.chapters)
          .innerJoin(t.series, eq(t.chapters.seriesId, t.series.id))
          .where(
            and(
              eq(t.chapters.monitored, true),
              eq(t.series.monitored, true),
              inArray(t.chapters.status, ['missing', 'failed']),
            ),
          )
          .orderBy(asc(t.series.sortTitle), asc(t.chapters.chapterSort))
          .limit(limit);
        return rows.map((r) => ({
          ...mapChapterRow(r.chapter),
          seriesTitle: r.seriesTitle,
        }));
      },

      async listMissingMonitoredBySeries(seriesId) {
        const rows = await db
          .select()
          .from(t.chapters)
          .where(
            and(
              eq(t.chapters.seriesId, seriesId),
              eq(t.chapters.monitored, true),
              inArray(t.chapters.status, ['missing', 'failed']),
            ),
          )
          .orderBy(asc(t.chapters.chapterSort));
        return rows.map(mapChapterRow);
      },

      async getStatsForSeries(seriesId) {
        const rows = await db
          .select({
            monitored: t.chapters.monitored,
            status: t.chapters.status,
            fileSize: t.chapters.fileSize,
          })
          .from(t.chapters)
          .where(eq(t.chapters.seriesId, seriesId));

        const st: SeriesStatsDto = {
          totalChapters: rows.length,
          monitoredChapters: 0,
          downloadedChapters: 0,
          missingChapters: 0,
          queuedChapters: 0,
          failedChapters: 0,
          sizeOnDisk: 0,
        };
        for (const ch of rows) {
          if (ch.monitored) st.monitoredChapters += 1;
          if (ch.status === 'downloaded') {
            st.downloadedChapters += 1;
            st.sizeOnDisk += ch.fileSize ?? 0;
          } else if (ch.status === 'missing' && ch.monitored) {
            st.missingChapters += 1;
          } else if (ch.status === 'queued' || ch.status === 'downloading') {
            st.queuedChapters += 1;
          } else if (ch.status === 'failed') {
            st.failedChapters += 1;
          }
        }
        return st;
      },

      async getCounts() {
        const rows = await db
          .select({
            status: t.chapters.status,
            count: sql<number>`count(*)`.mapWith(Number),
          })
          .from(t.chapters)
          .groupBy(t.chapters.status);
        let total = 0;
        let downloaded = 0;
        for (const r of rows) {
          total += r.count;
          if (r.status === 'downloaded') downloaded += r.count;
        }
        return { total, downloaded };
      },

      async recoverDownloadingChapters() {
        await db
          .update(t.chapters)
          .set({ status: 'queued', updatedAt: new Date().toISOString() })
          .where(eq(t.chapters.status, 'downloading'));
      },
    },

    jobs: {
      async listAll(limit = 100) {
        const rows = await db
          .select({
            job: t.downloadJobs,
            seriesTitle: t.series.title,
            chapterNumber: t.chapters.chapterNumber,
            chapterTitle: t.chapters.title,
          })
          .from(t.downloadJobs)
          .innerJoin(t.series, eq(t.downloadJobs.seriesId, t.series.id))
          .innerJoin(t.chapters, eq(t.downloadJobs.chapterId, t.chapters.id))
          .orderBy(desc(t.downloadJobs.createdAt))
          .limit(limit);
        return rows.map((r) => ({
          ...mapJobRow(r.job),
          seriesTitle: r.seriesTitle,
          chapterNumber: r.chapterNumber,
          chapterTitle: r.chapterTitle,
        }));
      },

      async getById(id) {
        const rows = await db
          .select()
          .from(t.downloadJobs)
          .where(eq(t.downloadJobs.id, id))
          .limit(1);
        return rows[0] ? mapJobRow(rows[0]) : null;
      },

      async getActiveForChapter(chapterId) {
        const rows = await db
          .select()
          .from(t.downloadJobs)
          .where(
            and(
              eq(t.downloadJobs.chapterId, chapterId),
              inArray(t.downloadJobs.status, ['queued', 'running']),
            ),
          )
          .limit(1);
        return rows[0] ? mapJobRow(rows[0]) : null;
      },

      async insert(row) {
        const rows = await db.insert(t.downloadJobs).values(row).returning();
        return mapJobRow(rows[0]!);
      },

      async update(id, patch) {
        const rows = await db
          .update(t.downloadJobs)
          .set(patch)
          .where(eq(t.downloadJobs.id, id))
          .returning();
        return rows[0] ? mapJobRow(rows[0]) : null;
      },

      async listQueued(limit = 20) {
        const rows = await db
          .select()
          .from(t.downloadJobs)
          .where(eq(t.downloadJobs.status, 'queued'))
          .orderBy(asc(t.downloadJobs.createdAt))
          .limit(limit);
        return rows.map(mapJobRow);
      },

      async countPending() {
        const rows = await db
          .select({ count: sql<number>`count(*)`.mapWith(Number) })
          .from(t.downloadJobs)
          .where(inArray(t.downloadJobs.status, ['queued', 'running']));
        return rows[0]?.count ?? 0;
      },

      async recoverStaleRunning() {
        const rows = await db
          .update(t.downloadJobs)
          .set({
            status: 'queued',
            startedAt: null,
            updatedAt: new Date().toISOString(),
          })
          .where(eq(t.downloadJobs.status, 'running'))
          .returning({ id: t.downloadJobs.id });
        return rows.length;
      },

      async deleteFinished() {
        const rows = await db
          .delete(t.downloadJobs)
          .where(inArray(t.downloadJobs.status, ['completed', 'failed', 'cancelled']))
          .returning({ id: t.downloadJobs.id });
        return rows.length;
      },
    },

    settings: {
      async get(key) {
        const rows = await db.select().from(t.settings).where(eq(t.settings.key, key)).limit(1);
        return rows[0]?.valueJson ?? null;
      },

      async getAll() {
        const rows = await db.select().from(t.settings);
        const out: Record<string, string> = {};
        for (const r of rows) {
          out[r.key] = r.valueJson;
        }
        return out;
      },

      async set(key, valueJson, updatedAt) {
        await db
          .insert(t.settings)
          .values({ key, valueJson, updatedAt })
          .onConflictDoUpdate({
            target: t.settings.key,
            set: { valueJson, updatedAt },
          });
      },
    },

    activity: {
      async listRecent(limit = 100) {
        const rows = await db
          .select()
          .from(t.activityLogs)
          .orderBy(desc(t.activityLogs.createdAt))
          .limit(limit);
        return rows.map(mapActivityRow);
      },

      async insert(row) {
        const rows = await db.insert(t.activityLogs).values(row).returning();
        return mapActivityRow(rows[0]!);
      },
    },
  };
}
