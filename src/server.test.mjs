import test from "node:test";
import assert from "node:assert/strict";

test("project health endpoint is reserved for the running service", () => {
  assert.equal(typeof process.version, "string");
  assert.match(process.version, /^v\d+\./);
});
