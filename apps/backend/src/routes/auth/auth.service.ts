import { FastifyReply } from "fastify";
import { getUser } from "../../providers/Users.database";
import { IUser } from "../../providers/schema/users";
import bcrypt from "bcrypt";
import { AuthenticationError } from "../../exceptions/http/AuthenticationError";
import { addUserToken, getUserTokenByRefreshHash, removeUserTokenByDeviceId, updateUserToken } from "../../providers/UserTokens.database";

export async function login(
  reply: FastifyReply,
  username: string,
  password: string,
  deviceId: string,
): Promise<{ accessToken: string; refreshToken: string; passwordChangeRequired: boolean }> {
  const user = await getUser(username);

  if (!user || user.username !== username || !(await bcrypt.compare(password, user.password))) {
    throw new AuthenticationError("Invalid username or password");
  }

  const { accessToken, refreshToken } = await generateTokens(reply, user, deviceId);

  saveRefreshToken(username, refreshToken, deviceId);

  return { accessToken: accessToken, refreshToken: refreshToken, passwordChangeRequired: user.passwordChangeRequired || false };
}

export async function refresh(
  reply: FastifyReply,
  refreshToken: string,
  username: string,
  deviceId: string,
): Promise<{ accessToken: string; newRefreshToken: string }> {
  const user = await getUser(username);

  if (!user) {
    throw new AuthenticationError("Invalid refresh token");
  }

  const storedRefreshToken = await getUserTokenByRefreshHash(refreshToken);

  if (!storedRefreshToken || storedRefreshToken.username !== username || storedRefreshToken.deviceId !== deviceId) {
    throw new AuthenticationError("Invalid refresh token");
  }

  const { accessToken, refreshToken: newRefreshToken } = await generateTokens(reply, user, deviceId);

  await updateUserToken(username, newRefreshToken);

  return { accessToken, newRefreshToken };
}

export async function logout(deviceId: string): Promise<void> {
  await removeUserTokenByDeviceId(deviceId);
}

export async function generateTokens(reply: FastifyReply, user: IUser, deviceId: string): Promise<{ refreshToken: string; accessToken: string }> {
  const accessToken = await reply.jwtSign({ username: user.username, deviceId }, { expiresIn: "15m" });

  const refreshToken = await reply.jwtSign({ username: user.username, deviceId }, { expiresIn: "7d" });

  return { accessToken, refreshToken };
}

async function saveRefreshToken(username: string, refreshToken: string, deviceId: string): Promise<void> {
  await addUserToken(username, refreshToken, deviceId);
}
