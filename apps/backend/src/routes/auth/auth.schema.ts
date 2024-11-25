import { z } from "zod";
import { buildJsonSchemas } from "fastify-zod";

const registerUserSchema = z.object({
  username: z.string().min(3).max(20),
  password: z.string().min(10).max(30),
  role: z.enum(["admin", "user"]),
});

export type RegisterUserInput = z.infer<typeof registerUserSchema>;

const registerUserResponseSchema = z.object({
  username: z.string(),
  role: z.enum(["admin", "user"]),
});

const loginUserSchema = z.object({
  username: z.string().min(1).max(20),
  password: z.string().min(1).max(30),
});

export type LoginUserInput = z.infer<typeof loginUserSchema>;

const loginUserResponseSchema = z.object({
  accessToken: z.string(),
});

export const { schemas: authSchemas, $ref } = buildJsonSchemas({
  registerUserSchema,
  registerUserResponseSchema,
  loginUserSchema,
  loginUserResponseSchema,
});
