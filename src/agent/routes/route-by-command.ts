import { type GraphStateType } from "../state.ts";

export const routeByCommand = (
  state: GraphStateType,
): "uppercase" | "lowercase" | "callModel" => {
  switch (state.command) {
    case "uppercase":
      return "uppercase";
    case "lowercase":
      return "lowercase";
    case "unknown":
      return "callModel";
  }
};