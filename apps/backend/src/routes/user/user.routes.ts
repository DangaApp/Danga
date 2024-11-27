import { FastifyInstance, FastifyPluginOptions } from "fastify";
import { $ref } from "./user.schema";
import * as userController from "./user.controller";

export function userRoutes(app: FastifyInstance, options: FastifyPluginOptions) {
  app.put(
    "/change/password",
    {
      schema: {
        body: $ref("changePasswordSchema"),
      },
    },
    userController.changePasswordHandler,
  );

  app.put(
    "/change/username",
    {
      schema: {
        body: $ref("changeUsernameSchema"),
      },
    },
    userController.changeUsernameHandler,
  );
}
