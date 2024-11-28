import { eq, and } from "drizzle-orm";
import { db } from "./Database";
import {
  monitoredHistoryTable,
  monitoredMangaTable,
  IMonitoredManga,
  IMonitoredHistory,
  ModifyType,
  monitoredVolumesTable,
  monitoredChaptersTable,
} from "./schema/monitored";

export async function monitorManga(mangaId: string, title: string, author: string, genre: string, coverImage: Buffer): Promise<void> {
  await db.insert(monitoredMangaTable).values({ id: mangaId, title, author, genre, coverImage }).execute();
  await addWatchedHistory(mangaId);
}

export async function unmonitorManga(mangaId: string): Promise<void> {
  await db.delete(monitoredMangaTable).where(eq(monitoredMangaTable.id, mangaId)).execute();
  await addUnwatchedHistory(mangaId);
}

export async function getMonitoredManga(mangaId: string): Promise<IMonitoredManga | undefined> {
  const res = await db.select().from(monitoredMangaTable).where(eq(monitoredMangaTable.id, mangaId)).execute();

  if (res.length === 0) {
    return undefined;
  }
  return res[0];
}

export async function getAllWatched(): Promise<IMonitoredManga[]> {
  return await db.select().from(monitoredMangaTable).execute();
}

export async function monitorVolume(volumeId: string, mangaId: string, volume: number): Promise<void> {
  await db.insert(monitoredVolumesTable).values({ id: volumeId, mangaId, volume }).execute();
  await addVolumeMonitoredHistory(volumeId, mangaId, volume);
}

export async function unmonitorVolume(volumeId: string, mangaId: string, volume: number): Promise<void> {
  await db
    .delete(monitoredVolumesTable)
    .where(and(eq(monitoredVolumesTable.id, volumeId), eq(monitoredVolumesTable.mangaId, mangaId)))
    .execute();
  await addVolumeUnmonitoredHistory(volumeId, mangaId, volume);
}

export async function monitorChapter(chapterId: string, mangaId: string, chapter: number): Promise<void> {
  await db.insert(monitoredChaptersTable).values({ id: chapterId, mangaId, chapter }).execute();
  await addChapterMonitoredHistory(chapterId, mangaId, chapter);
}

export async function unmonitorChapter(chapterId: string, mangaId: string, chapter: number): Promise<void> {
  await db
    .delete(monitoredChaptersTable)
    .where(and(eq(monitoredChaptersTable.id, chapterId), eq(monitoredChaptersTable.mangaId, mangaId)))
    .execute();
  await addChapterUnmonitoredHistory(chapterId, mangaId, chapter);
}

export async function addWatchedHistory(mangaId: string): Promise<void> {
  await db.insert(monitoredHistoryTable).values({ mangaId, modifyType: "monitor_manga" }).execute();
}

export async function addUnwatchedHistory(mangaId: string): Promise<void> {
  await db.insert(monitoredHistoryTable).values({ mangaId, modifyType: "unmonitor_manga" }).execute();
}

export async function addChapterMonitoredHistory(chapterId: string, mangaId: string, chapter: number): Promise<void> {
  await db.insert(monitoredHistoryTable).values({ chapterId, mangaId, modifyType: "monitor_chapter", chapter }).execute();
}

export async function addChapterUnmonitoredHistory(chapterId: string, mangaId: string, chapter: number): Promise<void> {
  await db.insert(monitoredHistoryTable).values({ chapterId, mangaId, modifyType: "unmonitor_chapter", chapter }).execute();
}

export async function addVolumeMonitoredHistory(volumeId: string, mangaId: string, volume: number): Promise<void> {
  await db.insert(monitoredHistoryTable).values({ volumeId, mangaId, modifyType: "monitor_volume", volume }).execute();
}

export async function addVolumeUnmonitoredHistory(volumeId: string, mangaId: string, volume: number): Promise<void> {
  await db.insert(monitoredHistoryTable).values({ volumeId, mangaId, modifyType: "unmonitor_volume", volume }).execute();
}

export async function getAllHistory(): Promise<IMonitoredHistory[]> {
  return await db.select().from(monitoredHistoryTable).execute();
}

export async function getAllHistoryByMangaId(mangaId: string): Promise<IMonitoredHistory[]> {
  return await db.select().from(monitoredHistoryTable).where(eq(monitoredHistoryTable.mangaId, mangaId)).execute();
}

export async function getAllHistoryByModifyType(modifyType: ModifyType): Promise<IMonitoredHistory[]> {
  return await db.select().from(monitoredHistoryTable).where(eq(monitoredHistoryTable.modifyType, modifyType)).execute();
}

export async function getAllHistoryByMangaIdAndModifyType(mangaId: string, modifyType: ModifyType): Promise<IMonitoredHistory[]> {
  return await db
    .select()
    .from(monitoredHistoryTable)
    .where(and(eq(monitoredHistoryTable.mangaId, mangaId), eq(monitoredHistoryTable.modifyType, modifyType)))
    .execute();
}
