const test = require("node:test");
const assert = require("node:assert/strict");
const { once } = require("node:events");
process.env.NODE_ENV = "test";
const { app } = require("./index");

async function request(path, options) {
  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  try {
    const { port } = server.address();
    return await fetch(`http://127.0.0.1:${port}${path}`, options);
  } finally {
    server.close();
  }
}

test("reports disabled integrations without pretending they are available", async () => {
  const response = await request("/api/health");
  assert.equal(response.status, 200);
  const payload = await response.json();
  assert.equal(payload.capabilities.analysis, false);
  assert.equal(payload.capabilities.accounts, false);
});

test("does not expose server implementation as static content", async () => {
  const response = await request("/server/index.js");
  assert.equal(response.status, 404);
});

test("serves the browser plant catalog as a public script", async () => {
  const response = await request("/plant-catalog.js");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /javascript/);
  assert.match(await response.text(), /window\.additionalPlants/);
});

test("serves attributed plant photos and allows Wikimedia image hosts", async () => {
  const response = await request("/plant-image-sources.js");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /javascript/);
  assert.match(await response.text(), /window\.plantImageSources/);
  assert.match(response.headers.get("content-security-policy"), /https:\/\/thumb\.wikimedia\.org/);
  assert.match(response.headers.get("content-security-policy"), /https:\/\/upload\.wikimedia\.org/);
});

test("rejects a disguised image before it can reach an analysis provider", async () => {
  const form = new FormData();
  form.append("image", new Blob(["not an image"], { type: "image/jpeg" }), "leaf.jpg");
  const response = await request("/api/analysis", { method: "POST", body: form });
  assert.equal(response.status, 422);
  const payload = await response.json();
  assert.equal(payload.error.code, "INVALID_IMAGE");
});

test("does not fabricate an analysis result when no validated model is configured", async () => {
  const form = new FormData();
  form.append("image", new Blob([Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])], { type: "image/png" }), "leaf.png");
  const response = await request("/api/analysis", { method: "POST", body: form });
  assert.equal(response.status, 503);
  const payload = await response.json();
  assert.equal(payload.error.code, "MODEL_UNAVAILABLE");
});
