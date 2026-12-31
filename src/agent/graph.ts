/**
 * Starter LangGraph.js Template
 * Make this code your own!
 */
import { START, END, StateGraph } from "@langchain/langgraph";
import { GraphState } from "./state.js";
import { 
  lowerCaseNode, 
  upperCaseNode, 
  chatResponseNode, 
  identifyIntent,
  callModel
} from "./nodes/index.ts";
import { routeByCommand } from "./routes/route-by-command.js";

export function buildGraph() {
  // Finally, create the graph itself.
  const builder = new StateGraph(GraphState)

  // Add the nodes to do the work.
  // Chaining the nodes together in this way
  // updates the types of the StateGraph instance
  // so you have static type checking when it comes time
  // to add the edges.
    .addNode("callModel", callModel)

    .addNode("identifyIntent", identifyIntent)
    .addNode("chatResponse", chatResponseNode)

    .addNode('uppercase', upperCaseNode)
    .addNode('lowercase', lowerCaseNode)

    .addEdge(START, "identifyIntent")
    .addConditionalEdges("identifyIntent", routeByCommand, {
        'uppercase': 'uppercase',
        'lowercase': 'lowercase',
        'callModel': 'callModel',
      }
    )
    .addEdge("uppercase", "chatResponse")
    .addEdge("lowercase", "chatResponse")
    .addEdge("callModel", "chatResponse")

    .addEdge("chatResponse", END)

  return builder.compile();
}

export const graph = buildGraph();
