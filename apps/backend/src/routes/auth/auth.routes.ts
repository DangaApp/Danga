import { FastifyInstance, FastifyPluginOptions } from "fastify";
import { $ref } from "./auth.schema";
import * as authController from "./auth.controller";

export function authRoutes(app: FastifyInstance, options: FastifyPluginOptions) {
  app.post(
    "/register",
    {
      schema: {
        body: $ref("registerUserSchema"),
        response: { 201: $ref("registerUserResponseSchema") },
      },
    },
    authController.registerHandler,
  );

  app.post(
    "/login",
    {
      schema: {
        body: $ref("loginUserSchema"),
        response: {
          201: $ref("loginUserResponseSchema"),
        },
      },
    },
    authController.loginHandler,
  );

  app.post(
    "/refresh",
    {
      schema: {
        response: {
          201: $ref("refreshTokenResponseSchema"),
        },
      },
    },
    authController.refreshHandler,
  );

  app.delete("/logout", authController.logoutHandler);

  app.put("/change-password", authController.changePasswordHandler);

  app.delete("/delete-user", authController.deleteUserHandler);
}
