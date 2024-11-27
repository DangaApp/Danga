import bcrypt from "bcrypt";

export async function hashString(str: string, rounds = 10): Promise<string> {
  return await bcrypt.hash(str, rounds);
}
