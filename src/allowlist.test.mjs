import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizeDestination,
  isAllowedDestination,
  validateDestination
} from "../public/allowlist.js";

const allowed = ["https://owen-fun.web.app"];

test("normalizes a hostname to HTTPS", () => {
  assert.equal(
    normalizeDestination("owen-fun.web.app/games").href,
    "https://owen-fun.web.app/games"
  );
});

test("allows the exact approved origin", () => {
  assert.equal(isAllowedDestination("https://owen-fun.web.app/games", allowed), true);
});

test("rejects lookalike and unlisted hosts", () => {
  assert.equal(isAllowedDestination("https://owen-fun.web.app.evil.example", allowed), false);
  assert.equal(isAllowedDestination("https://example.com", allowed), false);
});

test("rejects insecure protocols and non-standard ports", () => {
  assert.throws(() => validateDestination("http://owen-fun.web.app", allowed));
  assert.throws(() => validateDestination("https://owen-fun.web.app:8443", allowed));
});

test("rejects embedded credentials", () => {
  assert.throws(() => validateDestination("https://user:pass@owen-fun.web.app", allowed));
});

test("rejects malformed and blank input", () => {
  assert.throws(() => validateDestination("", allowed));
  assert.throws(() => validateDestination("https://", allowed));
});

test("rejects an empty or invalid allowlist", () => {
  assert.equal(isAllowedDestination("https://owen-fun.web.app", []), false);
  assert.equal(isAllowedDestination("https://owen-fun.web.app", ["not a URL"]), false);
});
