import { describe, it, expect, beforeAll, afterAll } from "vitest";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { runner } from "node-pg-migrate";

import pool from "./pool.js";

const migrationsDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../migrations",
);

const migrationOptions = {
  dir: migrationsDir,
  migrationsTable: "pgmigrations",
  log: () => {},
};

describe("migrations", () => {
  let client;

  beforeAll(async () => {
    client = await pool.connect();
  });

  afterAll(async () => {
    await runner({
      ...migrationOptions,
      dbClient: client,
      direction: "down",
      count: Infinity,
    });

    client.release();
    await pool.end();
  });

  it("runs migrations and records them", async () => {
    await runner({
      ...migrationOptions,
      dbClient: client,
      direction: "up",
    });

    const result = await client.query("SELECT name FROM pgmigrations");

    expect(result.rowCount).toBeGreaterThan(0);
  });
});
