import { FastifyInstance, FastifyPluginOptions } from "fastify";
import { getUser } from "../../providers/Users.database";
import { $ref } from "./auth.schema";
import { registerUser } from "./auth.controller";

export function authRoutes(
  app: FastifyInstance,
  options: FastifyPluginOptions
) {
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
    async (request, reply) => {
      const { username, password } = request.body as {
        username: string;
        password: string;
      };
      const user = await getUser(username);

      if (user && user.password === password) {
        const token = app.jwt.sign(
          {
            userId: username,
            role: user.role,
          },
          { expiresIn: "1h" }
        );
        reply.header(
          "Set-Cookie",
          `token=${token}; HttpOnly; Secure; SameSite=Strict`
        );
        return { message: "Logged in successfully" };
      }

      return { error: "Invalid username or password" };
    }
  );

  // app.post("/refresh", async (request, reply) => {
  //   const { refreshToken } = request.body as { refreshToken: string };

  //   // Validate the refresh token against the database
  //   const isValid = await validateRefreshToken(refreshToken);

  //   if (!isValid) {
  //     return reply.code(403).send({ error: "Invalid refresh token" });
  //   }

  //   const newToken = app.jwt.sign(
  //     { userId: "123", role: "user" },
  //     { expiresIn: "15m" }
  //   );
  //   reply.send({ token: newToken });
  // });

  app.delete("/logout", async (request, reply) => {});

  app.post(
    "/register",
    {
      schema: {
        body: $ref("registerUserSchema"),
        response: { 201: $ref("registerUserResponseSchema") },
      },
    },
    registerUser
  );

  app.put("/change-password", async (request, reply) => {});

  app.delete("/delete-user", async (request, reply) => {});
}
