import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { route } from "../src/agent/graph.js";

describe("Routers", () => {
  it("Test route", { timeout: 100_000 }, async () => {
    const res = route({ messages: [] });
    assert.equal(res, "callModel");
  });
});
