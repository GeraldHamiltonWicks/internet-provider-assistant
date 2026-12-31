import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { graph } from "../src/agent/graph.js";

describe("Graph", () => {
  it("converts messages to the requested case and leaves other messages unchanged", async () => {
    const upperResult = await graph.invoke({ messages: ["uppercase: Hello World"] });
    assert.equal(upperResult.output, "UPPERCASE: HELLO WORLD");

    const lowerResult = await graph.invoke({ messages: ["lowercase: Hello World"] });
    assert.equal(lowerResult.output, "lowercase: hello world");

    const unchangedResult = await graph.invoke({ messages: ["Hello World"] });
    assert.equal(unchangedResult.output, "Hello World");
  });
});
