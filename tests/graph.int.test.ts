import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { graph } from "../src/agent/graph.js";

describe("Graph", () => {
  it(
    "should process input through the graph",
    { timeout: 30_000 },
    async () => {
      const input = "What is the capital of France?";
      const result = await graph.invoke({ messages: [input] });

      assert.ok(result);
      assert.equal(typeof result, "object");
      assert.ok(result.messages);
      assert.ok(Array.isArray(result.messages));
      assert.ok(result.messages.length > 0);

      const lastMessage = result.messages[result.messages.length - 1];
      assert.match(lastMessage.content.toString().toLowerCase(), /hi/);
    },
  );
});
