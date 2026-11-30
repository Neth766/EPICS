const crypto = require("crypto");
const { z } = require("zod");

const registrationSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  password: z.string().min(8).max(128)
});

const loginSchema = z.object({
  email: z.string().trim().email().max(255),
  password: z.string().min(1).max(128)
});

const acceptedImages = new Map([
  ["image/jpeg", [[0xff, 0xd8, 0xff]]],
  ["image/png", [[0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]]],
  ["image/webp", [[0x52, 0x49, 0x46, 0x46]]]
]);

function hasMagic(buffer, signatures) {
  return signatures.some((signature) => signature.every((byte, index) => buffer[index] === byte));
}

function validateImage(file) {
  if (!file) return { ok: false, message: "Choose a JPEG, PNG, or WebP plant image." };
  if (!acceptedImages.has(file.mimetype) || !hasMagic(file.buffer, acceptedImages.get(file.mimetype))) {
    return { ok: false, message: "The uploaded file is not a valid JPEG, PNG, or WebP image." };
  }
  return {
    ok: true,
    sha256: crypto.createHash("sha256").update(file.buffer).digest("hex")
  };
}

module.exports = { registrationSchema, loginSchema, validateImage };
