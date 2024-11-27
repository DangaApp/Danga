import { FastifyReply, FastifyRequest } from "fastify";
import { LoginUserInput } from "./auth.schema";
import { login, logout, refresh } from "./auth.service";
import { HttpError } from "../../exceptions/http/HttpError";
import { logger } from "../../utils/logger";
import { handler } from "../../handlers/ExceptionHandler";

export async function loginHandler(request: FastifyRequest<{ Body: LoginUserInput }>, reply: FastifyReply) {
  const { username, password } = request.body as {
    username: string;
    password: string;
  };

  const deviceId = request.headers["user-agent"] || "";

  try {
    const { accessToken, refreshToken, passwordChangeRequired } = await login(reply, username, password, deviceId);

    reply.setCookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    return reply.code(201).send({ accessToken, refreshToken, passwordChangeRequired });
  } catch (error) {
    if (error instanceof HttpError) {
      return reply.code(error.statusCode).send({ error: error.message });
    }
    handler.handleError(error as Error);
    return reply.code(500).send({ error: "Internal server error" });
  }
}

export async function refreshHandler(request: FastifyRequest, reply: FastifyReply) {
  const { refreshToken } = request.cookies;

  const deviceId = request.headers["user-agent"] || "";

  if (!refreshToken) {
    return reply.code(401).send({ message: "Refresh token missing" });
  }

  let decodedToken: { username: string; deviceId: string } | undefined;
  try {
    decodedToken = request.server.jwt.verify<{ username: string; deviceId: string }>(refreshToken);
  } catch (error) {
    reply.code(401).send({ message: "Invalid refresh token" });
  }

  if (!decodedToken || decodedToken.deviceId !== deviceId) {
    return reply.code(401).send({ message: "Invalid refresh token" });
  }

  try {
    const { accessToken, newRefreshToken } = await refresh(reply, refreshToken, decodedToken.username, deviceId);
    reply.setCookie("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });
    return reply.code(201).send({ accessToken, refreshToken: newRefreshToken });
  } catch (error) {
    if (error instanceof HttpError) {
      return reply.code(error.statusCode).send({ error: error.message });
    }
    handler.handleError(error as Error);
    return reply.code(500).send({ error: "Internal server error" });
  }
}

export async function logoutHandler(request: FastifyRequest, reply: FastifyReply) {
  reply.clearCookie("refreshToken");
  const deviceId = request.headers["user-agent"] || "";

  await logout(deviceId);
}
