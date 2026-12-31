import { type GraphStateType } from "../state.ts";

export const upperCaseNode = (state: GraphStateType): GraphStateType => {
    const upperCaseText = state.output.toUpperCase();

    return {
        ...state,
        output: upperCaseText,
    }
}