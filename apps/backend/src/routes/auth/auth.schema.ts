import { z } from "zod";
import { buildJsonSchemas } from "fastify-zod";

// Login Route
const loginUserSchema = z.object({
  username: z.string().min(1).max(20),
  password: z.string().min(1).max(30),
});

export type LoginUserInput = z.infer<typeof loginUserSchema>;

const loginUserResponseSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
  passwordChangeRequired: z.boolean(),
});

// Refresh Route
const refreshUserResponseSchema = z.object({
  refreshToken: z.string(),
  accessToken: z.string(),
});

// Export schemas
export const { schemas: authSchemas, $ref } = buildJsonSchemas(
  {
    loginUserSchema,
    loginUserResponseSchema,
    refreshUserResponseSchema,
  },
  { $id: "AuthSchemas" },
);
