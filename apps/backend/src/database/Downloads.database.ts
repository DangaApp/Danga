import { eq } from "drizzle-orm";
import { ISourcePage } from "../sources/Source";
import { db } from "./Database";
import { downloadsTable, DownloadState, IDownload } from "./schema/downloads";

export async function addDownload(sourcePage: ISourcePage, state: DownloadState = "queued"): Promise<number> {
  const download = await db
    .insert(downloadsTable)
    .values({
      mangaId: sourcePage.mangadexId,
      sourceMangaId: sourcePage.sourceId,
      source: sourcePage.source,
      chapterNumber: sourcePage.chapterNumber,
      volumeNumber: sourcePage.volumeNumber,
      pageNumber: sourcePage.pageNumber,
      imageLink: sourcePage.imageLink,
      downloadLocation: "",
      state: state,
      queuedOn: new Date(),
      downloadingOn: null,
      downloadedOn: null,
      importedOn: null,
    })
    .returning({ id: downloadsTable.id });

  return download[0].id;
}

export async function getDownloadById(id: number): Promise<IDownload | null> {
  const res = await db.select().from(downloadsTable).where(eq(downloadsTable.id, id)).execute();

  if (res.length === 0) {
    return null;
  }
  return res[0];
}

export async function getDownloadsByMangaId(mangaId: string): Promise<IDownload[]> {
  return await db.select().from(downloadsTable).where(eq(downloadsTable.mangaId, mangaId)).execute();
}

export async function updateDownloadState(id: number, newState: DownloadState): Promise<void> {
  await db.update(downloadsTable).set({ state: newState }).where(eq(downloadsTable.id, id)).execute();

  if (newState === "downloading") {
    await db.update(downloadsTable).set({ downloadingOn: new Date() }).where(eq(downloadsTable.id, id)).execute();
  } else if (newState === "downloaded") {
    await db.update(downloadsTable).set({ downloadedOn: new Date() }).where(eq(downloadsTable.id, id)).execute();
  } else if (newState === "imported") {
    await db.update(downloadsTable).set({ importedOn: new Date() }).where(eq(downloadsTable.id, id)).execute();
  } else if (newState === "failed") {
    await db.update(downloadsTable).set({ failedOn: new Date() }).where(eq(downloadsTable.id, id)).execute();
  } else if (newState === "cancelled") {
    await db.update(downloadsTable).set({ cancelledOn: new Date() }).where(eq(downloadsTable.id, id)).execute();
  }
}

export async function updateDownloadLocation(id: number, newLocation: string): Promise<void> {
  await db.update(downloadsTable).set({ downloadLocation: newLocation }).where(eq(downloadsTable.id, id)).execute();
}
