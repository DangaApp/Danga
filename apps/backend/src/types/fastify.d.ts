import "@fastify/jwt";
import "fastify";

// Extend the FastifyJWT interface to include custom payload and user types
declare module "@fastify/jwt" {
  interface FastifyJWT {
    payload: { username: string; deviceId: string }; // Token payload structure
    user: { username: string; deviceId: string }; // Decoded token structure
  }
}

// Extend the FastifyInstance to include the `authenticate` method
declare module "fastify" {
  interface FastifyInstance {
    authenticate: (request: any, reply: any) => Promise<void>;
  }
}
