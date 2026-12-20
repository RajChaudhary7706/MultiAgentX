import { OpenAIEmbeddings } from "@langchain/openai";
import "dotenv/config";

export const embeddings = new OpenAIEmbeddings({
    model: "text-embedding-3-small",
    dimensions: 1024,
    apiKey: process.env.OPENAI_API_KEY,
});
