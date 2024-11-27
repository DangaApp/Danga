import * as db from "../../providers/Users.database";

export async function changePassword(newPassword: string): Promise<void> {
  await db.changePassword(newPassword);
}

export async function changeUsername(newUsername: string): Promise<void> {
  await db.changeUsername(newUsername);
}
