import { FastifyReply, FastifyRequest } from "fastify";
import { changePassword, changeUsername } from "./user.service";
import { HttpError } from "../../exceptions/http/HttpError";
import { ChangePasswordInput, ChangeUsernameInput } from "./user.schema";
import { logger } from "../../utils/logger";
import { handler } from "../../handlers/ExceptionHandler";

export async function changePasswordHandler(request: FastifyRequest<{ Body: ChangePasswordInput }>, reply: FastifyReply) {
  const { newPassword } = request.body;

  try {
    await changePassword(newPassword);
    return reply.code(201).send({ message: "Password changed successfully" });
  } catch (error) {
    if (error instanceof HttpError) {
      return reply.code(error.statusCode).send({ error: error.message });
    }
    handler.handleError(error as Error);
    return reply.code(500).send({ error: "Internal server error" });
  }
}

export async function changeUsernameHandler(request: FastifyRequest<{ Body: ChangeUsernameInput }>, reply: FastifyReply) {
  const { newUsername } = request.body;

  try {
    await changeUsername(newUsername);
    return reply.code(201).send({ message: "Username changed successfully" });
  } catch (error) {
    logger.error(error);
    if (error instanceof HttpError) {
      return reply.code(error.statusCode).send({ error: error.message });
    }
    handler.handleError(error as Error);
    return reply.code(500).send({ error: "Internal server error" });
  }
}
