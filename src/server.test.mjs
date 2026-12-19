import test from "node:test";
import assert from "node:assert/strict";
import { app } from "./server.mjs";

test("health endpoint reports that proxy traffic is not enabled", async (context) => {
  const server = app.listen(0, "127.0.0.1");
  context.after(() => new Promise((resolve) => server.close(resolve)));

  const address = server.address();
  const response = await fetch(`http://127.0.0.1:${address.port}/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    status: "ok",
    service: "owenfun-service-proxy",
    proxyReady: false
  });
});

test("home page is served", async (context) => {
  const server = app.listen(0, "127.0.0.1");
  context.after(() => new Promise((resolve) => server.close(resolve)));

  const address = server.address();
  const response = await fetch(`http://127.0.0.1:${address.port}/`);
  assert.equal(response.status, 200);
  assert.match(await response.text(), /Owen Service Proxy/);
});
