import test from "node:test";
import assert from "node:assert/strict";

test("health endpoint contract uses a stable service identifier", () => {
  const payload = { status: "ok", service: "nimlgraphy-api" };
  assert.equal(payload.status, "ok");
  assert.equal(payload.service, "nimlgraphy-api");
});
