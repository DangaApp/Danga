import { FastifyReply } from "fastify";
import { createUser, getUser, getUserTokenByRefreshHash, hasUser } from "../../providers/Users.database";
import jwt from "@fastify/jwt";
import { IUser, USER_ROLE } from "../../providers/schema/users";
import bcrypt from "bcrypt";
import { ConflictError } from "../../exceptions/http/ConflictError";
import { InternalError } from "../../exceptions/http/InternalError";
import { AuthenticationError } from "../../exceptions/http/AuthenticationError";

export async function register(username: string, password: string, role: USER_ROLE): Promise<void> {
  const usernameExists = await hasUser(username);
  if (usernameExists) {
    throw new ConflictError("Username already exists");
  }

  try {
    const hash = await hashString(password);
    await createUser(username, hash, role);
  } catch (error) {
    throw new InternalError("Internal server error");
  }
}

export async function login(reply: FastifyReply, username: string, password: string): Promise<{ accessToken: string; refreshToken: string }> {
  const user = await getUser(username);

  if (!user || user.username !== username || user.password !== password) {
    throw new AuthenticationError("Invalid username or password");
  }

  const { accessToken, refreshToken } = await generateTokens(reply, user);

  saveRefreshToken(refreshToken);

  return { accessToken: accessToken, refreshToken: refreshToken };
}

export async function refresh(
  reply: FastifyReply,
  refreshToken: string,
  username: string,
): Promise<{ accessToken: string; newRefreshToken: string }> {
  const user = await getUser(username);

  if (!user) {
    throw new AuthenticationError("Invalid refresh token");
  }

  const storedRefreshToken = await getUserTokenByRefreshHash(refreshToken);

  if (!storedRefreshToken) {
    throw new AuthenticationError("Invalid refresh token");
  }

  const { accessToken, refreshToken: newRefreshToken } = await generateTokens(reply, user);

  return { accessToken, newRefreshToken };
}

export async function generateTokens(reply: FastifyReply, user: IUser): Promise<{ refreshToken: string; accessToken: string }> {
  const accessToken = await reply.jwtSign({ userId: user.username, role: user.role }, { expiresIn: "15m" });

  const refreshToken = await reply.jwtSign({ userId: user.username, role: user.role }, { expiresIn: "7d" });

  return { accessToken, refreshToken };
}

export function verifyRefreshToken(refreshToken: string) {
  return jwt.verify(refreshToken, refreshSecret);
}

function saveRefreshToken(refreshToken: string) {
  const hash = hashString(refreshToken);
}

export async function hashString(str: string, rounds = 10): Promise<string> {
  return await bcrypt.hash(str, rounds);
}
