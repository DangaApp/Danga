import { eq } from "drizzle-orm";
import { settingsHistoryTable, settingsTable } from "./schema/settings";
import { db } from "./Database";

export async function getSetting(key: string): Promise<string | null> {
  const res = await db.select().from(settingsTable).where(eq(settingsTable.key, key)).execute();
  if (res.length === 0) {
    return null;
  }
  return res[0].value;
}

export async function setSetting(key: string, value: string): Promise<void> {
  const oldValue = await getSetting(key);
  await db
    .insert(settingsTable)
    .values({ key, value })
    .onConflictDoUpdate({ target: settingsTable.key, set: { value: value } })
    .execute();

  await addSettingHistory(key, oldValue, value);
}

export async function addSettingHistory(key: string, oldValue: string | null, newValue: string): Promise<void> {
  await db.insert(settingsHistoryTable).values({ key, oldValue, newValue }).execute();
}

async function insertKeyOrDoNothing(key: string, value: string): Promise<void> {
  await db.insert(settingsTable).values({ key, value }).onConflictDoNothing().execute();
}

export async function setDefaultSettingsIfNeeded(): Promise<void> {
  const defaultSettings: [string, any][] = [
    ["mangadexUsername", ""],
    ["mangadexPassword", ""],
    ["mangadexClientId", ""],
    ["mangadexClientSecret", ""],
    ["numberOfActiveDownloads", 5],
    ["savePathFormat", "{title}/V{volumeNumber}C{chapterNumber}"],
  ];

  for (const [key, value] of defaultSettings) {
    await insertKeyOrDoNothing(key, value.toString());
  }
}
