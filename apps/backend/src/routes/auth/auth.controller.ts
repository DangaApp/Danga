import { FastifyReply, FastifyRequest } from "fastify";
import { LoginUserInput, RegisterUserInput } from "./auth.schema";
import { login, refresh, register } from "./auth.service";
import { HttpError } from "../../exceptions/http/HttpError";
import { removeUserToken } from "../../providers/Users.database";

export async function registerHandler(req: FastifyRequest<{ Body: RegisterUserInput }>, reply: FastifyReply) {
  const { username, password, role } = req.body;

  try {
    await register(username, password, role);
    return reply.code(201).send({ username, role });
  } catch (error) {
    if (error instanceof HttpError) {
      return reply.code(error.statusCode).send({ error: error.message });
    }
    return reply.code(500).send({ error: "Internal server error" });
  }
}

export async function loginHandler(request: FastifyRequest<{ Body: LoginUserInput }>, reply: FastifyReply) {
  const { username, password } = request.body as {
    username: string;
    password: string;
  };

  try {
    const { accessToken, refreshToken } = await login(reply, username, password);

    reply.setCookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    return reply.code(201).send({ accessToken, refreshToken });
  } catch (error) {
    if (error instanceof HttpError) {
      return reply.code(error.statusCode).send({ error: error.message });
    }
    return reply.code(500).send({ error: "Internal server error" });
  }
}

export async function refreshHandler(request: FastifyRequest, reply: FastifyReply) {
  const { refreshToken } = request.cookies;

  if (!refreshToken) {
    return reply.code(401).send({ message: "Refresh token missing" });
  }

  let decodedToken;
  try {
    decodedToken = request.server.jwt.verify<{ userId: string; role: string }>(refreshToken);
  } catch (error) {
    reply.code(401).send({ message: "Invalid refresh token" });
  }

  if (!decodedToken) {
    return reply.code(401).send({ message: "Invalid refresh token" });
  }

  try {
    const { accessToken, newRefreshToken } = await refresh(reply, refreshToken, decodedToken.userId);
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
    return reply.code(500).send({ error: "Internal server error" });
  }
}

export async function logoutHandler(request: FastifyRequest, reply: FastifyReply) {
  reply.clearCookie("refreshToken");
  // removeUserToken();
  // TODO: Clear refresh token from database
}
