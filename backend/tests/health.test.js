import test from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../server.js";

test("GET /api/health returns the API health contract", async (t) => {
  const server = createApp().listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  t.after(() => new Promise((resolve, reject) =>
    server.close((error) => error ? reject(error) : resolve())
  ));

  const address = server.address();
  const response = await fetch(`http://127.0.0.1:${address.port}/api/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    status: "ok",
    service: "nimlgraphy-api"
  });
});
