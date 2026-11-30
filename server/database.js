const { Pool } = require("pg");

function createDatabase(config) {
  if (!config.databaseEnabled) return null;
  return new Pool({
    connectionString: config.DATABASE_URL,
    ssl: config.NODE_ENV === "production" ? { rejectUnauthorized: true } : undefined,
    max: 10,
    idleTimeoutMillis: 10_000,
    connectionTimeoutMillis: 5_000
  });
}

module.exports = { createDatabase };
