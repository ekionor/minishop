import { describe, it, expect, afterAll, afterEach, vi } from "vitest";
import request from "supertest";

import app from "./app.js";
import pool from "./db/pool.js";

afterAll(async () => {
  await pool.end();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Express application", () => {
  it("responds to an HTTP request", async () => {
    const response = await request(app).get("/");

    expect(response.status).toBe(404);
  });

  it("parses JSON", async () => {
    app.post("/parses-json", (req, res) => {
      res.send(req.body);
    });

    const response = await request(app)
      .post("/parses-json")
      .send({ name: "json", content: "parsing" });

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ name: "json", content: "parsing" });
  });

  it("responds ok when database is reachable", async () => {
    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "ok", database: "up" });
  });

  it("responds 503 and logs error when database is not reachable", async () => {
    const error = new Error("cant reach database");

    vi.spyOn(pool, "query").mockRejectedValue(error);
    vi.spyOn(console, "error").mockImplementation(() => {});

    const response = await request(app).get("/api/health");

    expect(response.status).toBe(503);
    expect(response.body).toEqual({ status: "error", database: "down" });
    expect(console.error).toHaveBeenCalledWith(error);
  });

  it("handles errors", async () => {
    const response = await request(app)
      .post("/api/health")
      .set("Content-Type", "application/json")
      .send("name:");

    expect(response.status).toBe(400);
    expect(response.headers["content-type"]).toContain("application/json");
    expect(response.body).toEqual({ message: "Invalid JSON" });
  });
});
