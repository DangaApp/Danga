import { eq, and } from "drizzle-orm";
import { db } from "./Database";
import {
  watchedHistoryTable,
  watchedTable,
  IWatched,
  IWatchedHistory,
  ModifyType,
  monitoredVolumesTable,
  monitoredChaptersTable,
} from "./schema/watched";

export async function addWatched(mangaId: string, title: string): Promise<void> {
  await db.insert(watchedTable).values({ id: mangaId, title }).execute();
  await addWatchedHistory(mangaId);
}

export async function removeWatched(mangaId: string): Promise<void> {
  await db.delete(watchedTable).where(eq(watchedTable.id, mangaId)).execute();
  await addUnwatchedHistory(mangaId);
}

export async function getWatched(mangaId: string): Promise<IWatched | undefined> {
  const res = await db.select().from(watchedTable).where(eq(watchedTable.id, mangaId)).execute();

  if (res.length === 0) {
    return undefined;
  }
  return res[0];
}

export async function getAllWatched(): Promise<IWatched[]> {
  return await db.select().from(watchedTable).execute();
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
  await db.insert(watchedHistoryTable).values({ mangaId, modifyType: "start_watching" }).execute();
}

export async function addUnwatchedHistory(mangaId: string): Promise<void> {
  await db.insert(watchedHistoryTable).values({ mangaId, modifyType: "stop_watching" }).execute();
}

export async function addChapterMonitoredHistory(chapterId: string, mangaId: string, chapter: number): Promise<void> {
  await db.insert(watchedHistoryTable).values({ chapterId, mangaId, modifyType: "monitor_chapter", chapter }).execute();
}

export async function addChapterUnmonitoredHistory(chapterId: string, mangaId: string, chapter: number): Promise<void> {
  await db.insert(watchedHistoryTable).values({ chapterId, mangaId, modifyType: "unmonitor_chapter", chapter }).execute();
}

export async function addVolumeMonitoredHistory(volumeId: string, mangaId: string, volume: number): Promise<void> {
  await db.insert(watchedHistoryTable).values({ volumeId, mangaId, modifyType: "monitor_volume", volume }).execute();
}

export async function addVolumeUnmonitoredHistory(volumeId: string, mangaId: string, volume: number): Promise<void> {
  await db.insert(watchedHistoryTable).values({ volumeId, mangaId, modifyType: "unmonitor_volume", volume }).execute();
}

export async function getAllHistory(): Promise<IWatchedHistory[]> {
  return await db.select().from(watchedHistoryTable).execute();
}

export async function getAllHistoryByMangaId(mangaId: string): Promise<IWatchedHistory[]> {
  return await db.select().from(watchedHistoryTable).where(eq(watchedHistoryTable.mangaId, mangaId)).execute();
}

export async function getAllHistoryByModifyType(modifyType: ModifyType): Promise<IWatchedHistory[]> {
  return await db.select().from(watchedHistoryTable).where(eq(watchedHistoryTable.modifyType, modifyType)).execute();
}

export async function getAllHistoryByMangaIdAndModifyType(mangaId: string, modifyType: ModifyType): Promise<IWatchedHistory[]> {
  return await db
    .select()
    .from(watchedHistoryTable)
    .where(and(eq(watchedHistoryTable.mangaId, mangaId), eq(watchedHistoryTable.modifyType, modifyType)))
    .execute();
}
