import Fastify from "fastify";

const app = Fastify();

// Define a basic route
app.get("/", async (request, reply) => {
  return { message: "Hello, Fastify!" };
});

// Start the server
const start = async () => {
  try {
    await app.listen({ port: 3000 });
    console.log("Server running at http://localhost:3000/");
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
