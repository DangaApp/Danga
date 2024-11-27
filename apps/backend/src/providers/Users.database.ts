import { eq } from "drizzle-orm";
import { db } from "./Database";
import { IUser, usersTable } from "./schema/users";
import { hashString } from "../utils/crypt";

export async function createUser(id: number, username: string, password: string, passwordChangeRequired: boolean): Promise<void> {
  const passwordHash = await hashString(password);
  await db.insert(usersTable).values({ username, password: passwordHash, passwordChangeRequired }).execute();
}

export async function createDefaultUserIfNotExists(): Promise<void> {
  const res = await db.select().from(usersTable).where(eq(usersTable.id, 1)).execute();
  if (res.length === 0) {
    await createUser(1, "admin", "admin", true);
  }
}

export async function getUser(username: string): Promise<IUser | null> {
  const res = await db.select().from(usersTable).where(eq(usersTable.username, username)).limit(1).execute();

  if (res.length === 0) {
    return null;
  }
  return res[0];
}

export async function changePassword(newPassword: string): Promise<void> {
  const newPasswordHash = await hashString(newPassword);
  await db.update(usersTable).set({ password: newPasswordHash, passwordChangeRequired: false }).where(eq(usersTable.id, 1)).execute();
}

export async function changeUsername(newUsername: string): Promise<void> {
  await db.update(usersTable).set({ username: newUsername }).where(eq(usersTable.id, 1)).execute();
}
