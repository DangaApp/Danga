import { FastifyReply, FastifyRequest } from "fastify";
import { RegisterUserInput } from "./auth.schema";
import { createUser, hasUser } from "../../providers/Users.database";
import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;

export async function registerUser(
  req: FastifyRequest<{ Body: RegisterUserInput }>,
  reply: FastifyReply
) {
  const { username, password, role } = req.body;

  const usernameExists = await hasUser(username);
  if (usernameExists) {
    return reply.code(400).send({ error: "Username already exists" });
  }

  try {
    const hash = await bcrypt.hash(password, SALT_ROUNDS);
    await createUser(username, hash, role);

    return reply.code(201).send({ username, role });
  } catch (err) {
    reply.code(500).send(err);
  }
}
