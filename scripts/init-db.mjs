import fs from "node:fs";
import path from "node:path";
import pg from "pg";

const { Pool } = pg;

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.error("ERROR: DATABASE_URL is not set. Add it to .env.local or your environment.");
  process.exit(1);
}

const useSsl =
  databaseUrl.includes("sslmode=require") ||
  process.env.PGSSLMODE === "require";

const pool = new Pool({
  connectionString: databaseUrl,
  ssl: useSsl ? { rejectUnauthorized: false } : undefined,
});

async function main() {
  const root = process.cwd();
  const schemaSql = fs.readFileSync(path.join(root, "db", "schema.sql"), "utf8");
  const seedSql = fs.readFileSync(path.join(root, "db", "seed.sql"), "utf8");

  await pool.query(schemaSql);
  await pool.query(seedSql);

  console.log("PostgreSQL schema and placeholder seed initialized successfully.");
}

main()
  .catch((err) => {
    console.error("Database initialization failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await pool.end();
  });
