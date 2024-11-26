import { eq } from "drizzle-orm";
import { db } from "./Database";
import { IUser, IUserToken, USER_ROLE, usersTable, userTokensTable } from "./schema/users";

export async function createUser(username: string, password: string, role: USER_ROLE): Promise<void> {
  await db.insert(usersTable).values({ username, password, role }).execute();
}

export async function getUser(username: string): Promise<IUser | null> {
  const res = await db.select().from(usersTable).where(eq(usersTable.username, username)).limit(1).execute();

  if (res.length === 0) {
    return null;
  }
  return res[0];
}

export async function getUsers(): Promise<IUser[]> {
  return await db.select().from(usersTable).execute();
}

export async function hasUser(username: string): Promise<boolean> {
  const res = await db.select().from(usersTable).where(eq(usersTable.username, username)).limit(1).execute();
  return res.length > 0;
}

export async function deleteUser(username: string): Promise<void> {
  await db.delete(usersTable).where(eq(usersTable.username, username)).execute();
}

export async function addUserToken(username: string, refreshToken: string, deviceId: string): Promise<void> {
  await db.insert(userTokensTable).values({ username, refreshToken, deviceId }).execute();
}

export async function getUserTokenByRefreshHash(refreshHash: string): Promise<IUserToken | null> {
  const res = await db.select().from(userTokensTable).where(eq(userTokensTable.refreshToken, refreshHash)).execute();
  if (res.length === 0) {
    return null;
  }
  return res[0];
}

export async function removeUserToken(refreshToken: string): Promise<void> {
  await db.delete(userTokensTable).where(eq(userTokensTable.refreshToken, refreshToken)).execute();
}
