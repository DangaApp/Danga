import Fastify, { FastifyReply, FastifyRequest } from "fastify";
import fastifyJwt from "@fastify/jwt";
import { authRoutes } from "./routes/auth/auth.routes";
import { userRoutes } from "./routes/user/user.routes";
import { authSchemas } from "./routes/auth/auth.schema";
import fastifyCookie from "@fastify/cookie";
import { userSchemas } from "./routes/user/user.schema";
import { createDefaultUserIfNotExists, createUser } from "./providers/Users.database";
import { setDefaultSettingsIfNeeded } from "./providers/Settings.database";

// Load .env file if not in production
if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

const app = Fastify({
  logger: {
    name: "Danga",
    level: process.env.LOG_LEVEL || "debug",
  },
});

app.register(fastifyCookie);
app.register(fastifyJwt, {
  secret: process.env.JWT_SECRET || "secret",
  cookie: {
    cookieName: "refreshToken",
    signed: false,
  },
  sign: {
    expiresIn: "15m",
  },
});

app.decorate("authorize", () => {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      await request.jwtVerify();
    } catch (err) {
      reply.code(401).send({ error: "Unauthorized" });
    }
  };
});

// Register routes
const apiRoutePrefix = "/api";
app.get(`${apiRoutePrefix}`, (request, reply) => {
  return { message: "Welcome to the Danga API!" };
});

app.register(authRoutes, { prefix: `${apiRoutePrefix}/auth` });
app.register(userRoutes, { prefix: `${apiRoutePrefix}/user` });

// Register Schemas
const schemas = [...authSchemas, ...userSchemas];
schemas.forEach((schema) => app.addSchema(schema));

const port = parseInt(process.env.PORT || "3000", 10);
app.listen({ port: port }, (err) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
});

createDefaultUserIfNotExists();
setDefaultSettingsIfNeeded();
