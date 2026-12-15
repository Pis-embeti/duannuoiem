import { Pool } from "pg";

declare global {
  // eslint-disable-next-line no-var
  var __pgPool: Pool | undefined;
}

export function getPool(): Pool | null {
  const connectionString = process.env.DATABASE_URL?.trim();
  if (!connectionString) {
    return null;
  }

  if (!global.__pgPool) {
    const useSsl =
      connectionString.includes("sslmode=require") ||
      process.env.PGSSLMODE === "require" ||
      process.env.NODE_ENV === "production";

    global.__pgPool = new Pool({
      connectionString,
      ssl: useSsl ? { rejectUnauthorized: false } : undefined,
      max: 10,
      idleTimeoutMillis: 30000,
    });
  }

  return global.__pgPool;
}
