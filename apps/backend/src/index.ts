import Fastify from "fastify";
import fastifyJwt from "@fastify/jwt";
import { authRoutes } from "./routes/auth/auth.routes";
import { authSchemas } from "./routes/auth/auth.schema";
import fastifyCookie from "@fastify/cookie";

// Load .env file if not in production
if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

const app = Fastify();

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

app.decorate("authorize", (roles: string[]) => {
  return async (request: any, reply: any) => {
    try {
      await request.jwtVerify();
      if (!roles.includes(request.user.role)) {
        reply.code(403).send({ error: "Forbidden" });
      }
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

// Register Schemas
for (let schema of [...authSchemas]) {
  app.addSchema(schema);
}

const port = parseInt(process.env.PORT || "3000", 10);
app.listen({ port: port }, (err) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Server is running on http://localhost:${port}`);
});
