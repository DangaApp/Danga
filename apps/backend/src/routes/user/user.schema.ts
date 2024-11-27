import { buildJsonSchemas } from "fastify-zod";
import { z } from "zod";

// Change Password Route
const changePasswordSchema = z.object({
  newPassword: z.string().min(10).max(30),
});

export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;

// Change Username Route
const changeUsernameSchema = z.object({
  newUsername: z.string().min(3).max(20),
});

export type ChangeUsernameInput = z.infer<typeof changeUsernameSchema>;

// Export schemas
export const { schemas: userSchemas, $ref } = buildJsonSchemas(
  {
    changePasswordSchema,
    changeUsernameSchema,
  },
  { $id: "UserSchemas" },
);
