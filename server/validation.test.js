const test = require("node:test");
const assert = require("node:assert/strict");
const { validateImage } = require("./validation");

test("accepts a PNG with a matching file signature", () => {
  const result = validateImage({ mimetype: "image/png", buffer: Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]) });
  assert.equal(result.ok, true);
  assert.match(result.sha256, /^[a-f0-9]{64}$/);
});

test("rejects an image MIME type with an invalid file signature", () => {
  const result = validateImage({ mimetype: "image/jpeg", buffer: Buffer.from("not-an-image") });
  assert.equal(result.ok, false);
});
