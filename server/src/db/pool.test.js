import { describe, it, expect, afterAll } from "vitest";

import pool from "./pool.js";

afterAll(async () => {
  await pool.end();
});

describe("DB Pool", () => {
  it("connects to PostgreSQL", async () => {
    const result = await pool.query("SELECT 1 AS result");

    expect(result.rowCount).toBe(1);
    expect(result.rows[0].result).toBe(1);
  });
});
