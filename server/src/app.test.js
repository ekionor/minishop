import { describe, it, expect } from "vitest";
import request from "supertest";

import app from "./app.js";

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

  it("responds to health", async () => {
    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "ok" });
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
