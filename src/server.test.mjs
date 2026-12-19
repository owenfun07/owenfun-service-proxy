import test from "node:test";
import assert from "node:assert/strict";
import { app } from "./server.mjs";
import { ALLOWED_PROXY_HOSTS, createWispPolicy, isAllowedProxyDestination } from "./proxy-policy.mjs";

test("health endpoint reports the restricted Scramjet transport", async () => {
  const response = await app.inject({ method: "GET", url: "/health" });
  assert.equal(response.statusCode, 200);
  assert.deepEqual(response.json(), {
    status: "ok",
    service: "owenfun-service-proxy",
    proxyReady: true,
    transportEnabled: true,
    allowedHosts: ["owen-fun.web.app"],
    allowedPorts: [443],
    restrictions: {
      directIp: false,
      privateAndLoopbackIps: false,
      udp: false
    }
  });
});

test("only the exact approved host on HTTPS port is allowed", () => {
  assert.deepEqual(ALLOWED_PROXY_HOSTS, ["owen-fun.web.app"]);
  assert.equal(isAllowedProxyDestination("owen-fun.web.app", 443), true);
  assert.equal(isAllowedProxyDestination("OWEN-FUN.WEB.APP", 443), true);
  assert.equal(isAllowedProxyDestination("sub.owen-fun.web.app", 443), false);
  assert.equal(isAllowedProxyDestination("example.com", 443), false);
  assert.equal(isAllowedProxyDestination("owen-fun.web.app", 80), false);
});

test("Wisp policy disables direct IP, private IP, loopback, and UDP access", () => {
  const policy = createWispPolicy();
  assert.equal(policy.hostname_whitelist[0].test("owen-fun.web.app"), true);
  assert.equal(policy.hostname_whitelist[0].test("example.com"), false);
  assert.deepEqual(policy.port_whitelist, [443]);
  assert.equal(policy.allow_direct_ip, false);
  assert.equal(policy.allow_private_ips, false);
  assert.equal(policy.allow_loopback_ips, false);
  assert.equal(policy.allow_udp_streams, false);
  assert.equal(policy.allow_tcp_streams, true);
});

test("home page loads the Scramjet runtime", async () => {
  const response = await app.inject({ method: "GET", url: "/" });
  assert.equal(response.statusCode, 200);
  assert.match(response.body, /Owen.fun/);
  assert.match(response.body, /scramjet\.all\.js/);
});

test("Scramjet, libcurl, and BareMux runtime assets are mounted", async () => {
  for (const url of ["/scram/scramjet.all.js", "/libcurl/index.mjs", "/baremux/index.js"]) {
    const response = await app.inject({ method: "GET", url });
    assert.equal(response.statusCode, 200, `${url} should be served`);
  }
});

test("unknown paths return the custom not-found page", async () => {
  const response = await app.inject({ method: "GET", url: "/not-a-real-route" });
  assert.equal(response.statusCode, 404);
  assert.match(response.body, /not found/i);
});

test.after(async () => {
  await app.close();
});
