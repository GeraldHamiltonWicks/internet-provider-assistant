import { type GraphStateType } from "../state.ts";

export const lowerCaseNode = (state: GraphStateType): GraphStateType => {
    const lowerCaseText = state.output.toLowerCase();

    return {
        ...state,
        output: lowerCaseText,
    }
}