import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  messages: {},
  activeChat: null,
  onlineUsers: [],
  typing: {},
};

export const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    setActiveChat: (state, action) => {
      state.activeChat = action.payload;
    },
    addMessage: (state, action) => {
      const { chatId, message } = action.payload;
      if (!state.messages[chatId]) {
        state.messages[chatId] = [];
      }
      state.messages[chatId].push(message);
    },
    setMessages: (state, action) => {
      const { chatId, messages } = action.payload;
      state.messages[chatId] = messages;
    },
    setOnlineUsers: (state, action) => {
      state.onlineUsers = action.payload;
    },
    setTyping: (state, action) => {
      const { chatId, isTyping, userId } = action.payload;
      if (!state.typing[chatId]) {
        state.typing[chatId] = {};
      }
      state.typing[chatId][userId] = isTyping;
    },
  },
});

export const {
  setActiveChat,
  addMessage,
  setMessages,
  setOnlineUsers,
  setTyping,
} = chatSlice.actions;
export default chatSlice.reducer;
