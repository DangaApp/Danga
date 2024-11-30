import { eq } from "drizzle-orm";
import { settingsHistoryTable, settingsTable } from "./schema/settings";
import { db } from "./Database";

export async function getSetting(key: SettingKey): Promise<string> {
  const res = await db.select().from(settingsTable).where(eq(settingsTable.key, key)).execute();
  return res[0].value;
}

export async function setSetting(key: SettingKey, value: string): Promise<void> {
  const oldValue = await getSetting(key);
  await db
    .insert(settingsTable)
    .values({ key, value })
    .onConflictDoUpdate({ target: settingsTable.key, set: { value: value } })
    .execute();

  await addSettingHistory(key, oldValue, value);
}

export async function addSettingHistory(key: SettingKey, oldValue: string | null, newValue: string): Promise<void> {
  await db.insert(settingsHistoryTable).values({ key, oldValue, newValue }).execute();
}

async function insertKeyOrDoNothing(key: SettingKey, value: string): Promise<void> {
  await db.insert(settingsTable).values({ key, value }).onConflictDoNothing().execute();
}

export type SettingKey =
  | "mangadexUsername"
  | "mangadexPassword"
  | "mangadexClientId"
  | "mangadexClientSecret"
  | "numberOfActiveDownloads"
  | "savePathFormat";

export async function setDefaultSettingsIfNeeded(): Promise<void> {
  const defaultSettings: [SettingKey, any][] = [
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
