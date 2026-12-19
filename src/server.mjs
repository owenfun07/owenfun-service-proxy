import Fastify from "fastify";
import fastifyStatic from "@fastify/static";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(currentDir, "../public");

export const app = Fastify({
  logger: process.env.NODE_ENV !== "test"
});

await app.register(fastifyStatic, {
  root: publicDir,
  prefix: "/",
  decorateReply: true
});

app.get("/health", async () => ({
  status: "ok",
  service: "owenfun-service-proxy",
  proxyReady: false,
  transportEnabled: false
}));

app.setNotFoundHandler(async (_request, reply) => {
  return reply.code(404).type("text/plain").send("Not found");
});

const port = Number(process.env.PORT || 8080);
const host = process.env.HOST || "0.0.0.0";

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    await app.listen({ port, host });
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
}
