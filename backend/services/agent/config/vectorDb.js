import { Pinecone } from "@pinecone-database/pinecone";
import { PineconeStore } from "@langchain/pinecone";
import "dotenv/config";
import { embeddings } from "./embeddings.js";

const pinecone = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY,
});

const pineconeIndex = pinecone.index(process.env.PINECONE_INDEX);

export const vectorStore = async (docs, collectionName) => {
    return await PineconeStore.fromDocuments(docs, embeddings, {
        pineconeIndex,
        namespace: collectionName,
    });
};

export const getVectorStore = async (collectionName) => {
    return await PineconeStore.fromExistingIndex(embeddings, {
        pineconeIndex,
        namespace: collectionName,
    });
};