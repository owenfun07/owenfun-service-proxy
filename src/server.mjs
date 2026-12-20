import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Fastify from "fastify";
import fastifyStatic from "@fastify/static";
import { server as wisp, logging } from "@mercuryworkshop/wisp-js/server";
import { scramjetPath } from "@mercuryworkshop/scramjet/path";
import { libcurlPath } from "@mercuryworkshop/libcurl-transport";
import { baremuxPath } from "@mercuryworkshop/bare-mux/node";
import { ALLOWED_PROXY_HOSTS, createWispPolicy } from "./proxy-policy.mjs";

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(currentDir, "../public");

// The server-side Wisp whitelist is the authoritative destination gate.
logging.set_level(logging.WARN);
Object.assign(wisp.options, createWispPolicy());

export const app = Fastify({
  logger: process.env.NODE_ENV !== "test",
  serverFactory: (handler) => createServer()
    .on("request", (request, response) => {
      response.setHeader("Cross-Origin-Opener-Policy", "same-origin");
      response.setHeader("Cross-Origin-Embedder-Policy", "require-corp");
      handler(request, response);
    })
    .on("upgrade", (request, socket, head) => {
      if (request.url === "/wisp/") {
        wisp.routeRequest(request, socket, head);
      } else {
        socket.destroy();
      }
    })
});

await app.register(fastifyStatic, {
  root: publicDir,
  prefix: "/",
  decorateReply: true
});
await app.register(fastifyStatic, {
  root: scramjetPath,
  prefix: "/scram/",
  decorateReply: false
});
await app.register(fastifyStatic, {
  root: libcurlPath,
  prefix: "/libcurl/",
  decorateReply: false
});
await app.register(fastifyStatic, {
  root: baremuxPath,
  prefix: "/baremux/",
  decorateReply: false
});

app.get("/health", async () => ({
  status: "ok",
  service: "owenfun-service-proxy",
  proxyReady: true,
  transportEnabled: true,
  allowedHosts: ALLOWED_PROXY_HOSTS,
  allowedPorts: [443],
  restrictions: {
    directIp: false,
    privateAndLoopbackIps: false,
    udp: false
  }
}));

app.setNotFoundHandler(async (_request, reply) => {
  return reply.code(404).type("text/html").sendFile("404.html");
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
