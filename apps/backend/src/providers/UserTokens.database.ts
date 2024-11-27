import { hashString } from "../utils/crypt";
import { db } from "./Database";
import { IUserToken, userTokensTable } from "./schema/users";
import { eq } from "drizzle-orm";

export async function addUserToken(username: string, refreshToken: string, deviceId: string): Promise<void> {
  const hash = await hashString(refreshToken);
  await db.insert(userTokensTable).values({ username, refreshToken: hash, deviceId: deviceId }).execute();
}

export async function getUserTokenByRefreshHash(refreshToken: string): Promise<IUserToken | null> {
  const hash = await hashString(refreshToken);
  const res = await db.select().from(userTokensTable).where(eq(userTokensTable.refreshToken, hash)).execute();
  if (res.length === 0) {
    return null;
  }
  return res[0];
}

export async function removeUserTokenByDeviceId(deviceId: string): Promise<void> {
  await db.delete(userTokensTable).where(eq(userTokensTable.deviceId, deviceId)).execute();
}

export async function removeUserTokenByUsername(username: string): Promise<void> {
  await db.delete(userTokensTable).where(eq(userTokensTable.username, username)).execute();
}

export async function removeUserTokenByTokenHash(refreshToken: string): Promise<void> {
  const hash = await hashString(refreshToken);
  await db.delete(userTokensTable).where(eq(userTokensTable.refreshToken, hash)).execute();
}

export async function updateUserToken(username: string, refeshToken: string): Promise<void> {
  const hash = await hashString(refeshToken);
  await db.update(userTokensTable).set({ refreshToken: hash }).where(eq(userTokensTable.username, username)).execute();
}
