import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { app } from "./server.mjs";

async function startTestServer(context) {
  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  context.after(() => new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  }));
  const address = server.address();
  assert.ok(address && typeof address === "object");
  return `http://127.0.0.1:${address.port}`;
}

test("health endpoint reports that proxy traffic is not enabled", async (context) => {
  const baseUrl = await startTestServer(context);
  const response = await fetch(`${baseUrl}/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    status: "ok",
    service: "owenfun-service-proxy",
    proxyReady: false
  });
});

test("home page is served", async (context) => {
  const baseUrl = await startTestServer(context);
  const response = await fetch(`${baseUrl}/`);
  assert.equal(response.status, 200);
  assert.match(await response.text(), /Owen Service Proxy/);
});
