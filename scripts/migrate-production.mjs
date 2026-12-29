// Applies the additive database changes 0002, 0004 and 0005 during a Vercel production build.
// Preview and local builds skip this. The SQL is one transaction and safe to run again.
// If it fails, the build fails and the current site stays online.
import { readFile } from "node:fs/promises";
import pg from "pg";

if (process.env.VERCEL_ENV !== "production") {
  console.log("migrate: not a production build, skipped");
  process.exit(0);
}

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!url) throw new Error("migrate: DATABASE_URL is not set");

const sql = await readFile(new URL("../migrations/tools/apply_0002_to_0005.sql", import.meta.url), "utf8");
const client = new pg.Client({ connectionString: url.replace("sslmode=require", "sslmode=verify-full") });
await client.connect();
try {
  await client.query(sql);
  console.log("migrate: database is up to date");
} finally {
  await client.end();
}
