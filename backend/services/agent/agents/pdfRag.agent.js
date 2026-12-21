import fs from "fs";
import { PDFParse } from "pdf-parse";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { getModel } from "../config/llmModels.js";
import { vectorStore } from "../config/vectorDb.js";
import { deductCredits } from "../utils/deductCredits.js";
import { checkAgentLimit } from "../config/agentlimit.js";

export const pdfRag = async (state) => {


    try {
        await checkAgentLimit(state.userId, "pdfRag")
        if (!state?.file?.path) {
            return {
                ...state,
                aiResponse: "Please upload a PDF file first."
            };
        }

        const buffer = fs.readFileSync(state.file.path);
        const pdf = new PDFParse({ data: buffer });
        const result = await pdf.getText();
        const text = result.text;

        const splitter = new RecursiveCharacterTextSplitter({
            chunkSize: 1000,
            chunkOverlap: 200,
        });
        const docs = await splitter.createDocuments([text]);

        const collectionName = state.conversationId
            ? `pdf-${state.conversationId}`
            : `pdf-${Date.now()}`;

        const store = await vectorStore(docs, collectionName);
        const relevantDocs = await store.similaritySearch(state.prompt || "Summarize this document", 4);
        const context = relevantDocs.map((doc) => doc.pageContent).join("\n\n");

        const llm = await getModel("pdf");
        const prompt = `You are a helpful AI assistant. Answer the user's question using ONLY the context extracted from the uploaded PDF.

Context:
${context}

Question:
${state.prompt}
`;

        const response = await llm.invoke(prompt);
        if (state.userId) {
            await deductCredits(state.userId, "pdf");
        }

        return {
            ...state,
            aiResponse: response.content,
        };
    } catch (error) {
        console.error("PDF RAG agent error:", error);
        return {
            ...state,
            aiResponse: error?.data?.message || "Failed to analyze pdf..",
        }
    } finally {
        if (state?.file?.path && fs.existsSync(state.file.path)) {
            fs.unlinkSync(state.file.path);
        }
    }
};