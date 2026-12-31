import { AIMessage } from "@langchain/core/messages"
import { type GraphStateType } from "../state.ts"

export const chatResponseNode = (state: GraphStateType): GraphStateType => {
    const responseText = state.output
    const aiMessage = new AIMessage(responseText)

    return {
        ...state,
        messages: [
            ...state.messages,
            aiMessage,
        ]
    }
}