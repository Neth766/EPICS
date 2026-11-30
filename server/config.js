const { z } = require("zod");
require("dotenv").config();

const environment = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  APP_ORIGIN: z.string().url().optional(),
  DATABASE_URL: z.string().url().optional(),
  JWT_SECRET: z.string().min(32).optional(),
  MODEL_API_URL: z.string().url().optional(),
  MODEL_API_TOKEN: z.string().min(1).optional()
}).parse(process.env);

function getConfig() {
  const databaseEnabled = Boolean(environment.DATABASE_URL);
  const authEnabled = databaseEnabled && Boolean(environment.JWT_SECRET);
  const modelEnabled = Boolean(environment.MODEL_API_URL);

  return {
    ...environment,
    databaseEnabled,
    authEnabled,
    modelEnabled
  };
}

module.exports = { getConfig };
