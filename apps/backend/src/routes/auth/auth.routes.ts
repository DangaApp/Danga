import { FastifyInstance, FastifyPluginOptions } from "fastify";
import { $ref } from "./auth.schema";
import * as authController from "./auth.controller";

export function authRoutes(app: FastifyInstance, options: FastifyPluginOptions) {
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
          201: $ref("refreshUserResponseSchema"),
        },
      },
    },
    authController.refreshHandler,
  );

  app.delete("/logout", authController.logoutHandler);
}
