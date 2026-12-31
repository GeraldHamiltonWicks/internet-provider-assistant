import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { routeByCommand } from "../src/agent/routes/route-by-command.js";

describe("Command routing", () => {
  it("routes each detected command to its matching graph node", () => {
    assert.equal(routeByCommand({ messages: [], output: "", command: "uppercase" }), "uppercase");
    assert.equal(routeByCommand({ messages: [], output: "", command: "lowercase" }), "lowercase");
    assert.equal(routeByCommand({ messages: [], output: "", command: "unknown" }), "callModel");
  });
});
