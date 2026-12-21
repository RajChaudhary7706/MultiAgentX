import { createSlice } from "@reduxjs/toolkit";

const messageSlice = createSlice({
    name: "messages",
    initialState: {
        messages: [],
        selectedMessage: null,
        artifacts: [],
        isLoading: false
    },
    reducers: {
        setMessages: (state, action) => {
            state.messages = action.payload
        },
        addMessage: (state, action) => {
            state.messages.push(action.payload)
        },
        setSelectedMessage: (state, action) => {
            state.selectedMessage = action.payload
        },
        setArtifacts: (state, action) => {
            state.artifacts = action.payload;
        },
        setIsLoading: (state, action) => {
            state.isLoading = action.payload;
        }
    }
})

export const { setMessages, addMessage, setSelectedMessage, setArtifacts, setIsLoading } = messageSlice.actions
export default messageSlice.reducer
