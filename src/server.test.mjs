import test from "node:test";
import assert from "node:assert/strict";
import { app } from "./server.mjs";

test("health endpoint confirms proxy transport is disabled", async () => {
  const response = await app.inject({ method: "GET", url: "/health" });
  assert.equal(response.statusCode, 200);
  assert.deepEqual(response.json(), {
    status: "ok",
    service: "owenfun-service-proxy",
    proxyReady: false,
    transportEnabled: false
  });
});

test("home page is served", async () => {
  const response = await app.inject({ method: "GET", url: "/" });
  assert.equal(response.statusCode, 200);
  assert.match(response.body, /Owen.fun/);
});

test("unknown paths do not fall through to a proxy handler", async () => {
  const response = await app.inject({ method: "GET", url: "/not-a-real-route" });
  assert.equal(response.statusCode, 404);
});

test.after(async () => {
  await app.close();
});
