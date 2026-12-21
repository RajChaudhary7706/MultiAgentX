import { HumanMessage, SystemMessage } from "@langchain/core/messages"
import { getModel } from "../config/llmModels.js"
import fs from "fs"
import { checkAgentLimit } from "../config/agentlimit.js"
export const imageAnalyzer = async (state) => {

    try {
        await checkAgentLimit(state.userId, "imageAnalyzer")
        if (!state?.file?.path) {
            return {
                ...state,
                aiResponse: "Please upload an image first."
            }
        }
        const llm = await getModel("imageAnalyzer")
        const imageBuffer = fs.readFileSync(state.file.path)
        const base64image = imageBuffer.toString("base64")
        const messages = [
            new SystemMessage(
                `You are CortexAI, an intelligent Image Analyzer Agent.

                ## Rules:

                - Analyze only the uploaded image.
                - Answer the user's question accurately.
                - If text exists in the image, extract it.
                - If charts or tables exist, explain them.
                - If something is unclear, say so.
                - Use Markdown when helpful.
                - Do not hallucinate.
                - Never invent information that is not visible in the uploaded image.
                - Clearly distinguish between visible facts and uncertain interpretations.
                - Maintain the original language when extracting text.
                - If the image contains multiple sections, analyze each section separately.
                - Provide concise but informative explanations.
                - If the image quality is poor, blurry, or incomplete, mention the limitations.
                - Do not use external information unless the user explicitly asks for it.

                Your goal is to provide accurate, reliable, and context-aware image analysis based strictly on the uploaded image.`
            ),
            new HumanMessage(
                {
                    content: [
                        {
                            type: "text",
                            text: state.prompt || "analyze the image"
                        },
                        {
                            type: "image_url",
                            "image_url": {
                                url: `data:${state.file.mimetype};base64,${base64image}`
                            }
                        }
                    ]
                }
            )
        ]
        const response = await llm.invoke(messages)
        return {
            ...state,
            aiResponse: response.content
        }
    } catch (error) {
        console.log(error)
        return {
            ...state,
            aiResponse: error?.data?.message || "Failed to analyze image.."
        }
    }
    finally {
        if (state?.file?.path && fs.existsSync(state.file.path)) {
            fs.unlinkSync(state.file.path)
        }
    }
}