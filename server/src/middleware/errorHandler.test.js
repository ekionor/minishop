import { vi, describe, it, expect, afterEach } from "vitest";
import request from "supertest";
import express from "express";

import errorHandler from "./errorHandler.js";

afterEach(() => {
  vi.restoreAllMocks();
});

const errorApp = express();

let error;

errorApp.get("/test-error", (req, res, next) => {
  error = new Error("Database connection failed: internal details");
  next(error);
});

errorApp.use(errorHandler);

describe("Error Handler", () => {
  it("handles errors and sends generic message to client", async () => {
    const response = await request(errorApp).get("/test-error");

    expect(response.status).toBe(500);
    expect(response.headers["content-type"]).toContain("application/json");
    expect(response.body).toEqual({ message: "Internal server error" });
  });

  it("delegates errors when headers have already been sent", () => {
    let status = vi.fn();
    const json = vi.fn();
    const res = { headersSent: true, status, json };
    status.mockReturnValue(res);
    const next = vi.fn();
    const err = new Error();

    errorHandler(err, {}, res, next);

    expect(next).toHaveBeenCalledOnce();
    expect(next).toHaveBeenCalledWith(err);

    expect(res.status).not.toHaveBeenCalled();
    expect(res.json).not.toHaveBeenCalled();
  });

  it("logs the error internally", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    await request(errorApp).get("/test-error");

    expect(console.error).toHaveBeenCalledWith(error);
  });
});
