import { describe, it, expect, afterAll, beforeAll } from "vitest";
import { once } from "node:events";

import startServer from "./server.js";

let server;

beforeAll(async () => {
  server = startServer(0);
  await once(server, "listening");
});

afterAll(async () => {
  await new Promise((resolve, reject) => {
    if (!server || !server.listening) {
      return;
    }

    server.close((error) => {
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });
  });
});

describe("server", () => {
  it("starts the server", () => {
    expect(server.listening).toBe(true);
  });
});
