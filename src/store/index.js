import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import caseReducer from "./slices/caseSlice";
import documentReducer from "./slices/documentSlice";
import chatReducer from "./slices/chatSlice";
import notificationReducer from "./slices/notificationSlice";
import userReducer from "./slices/userSlice";
import cashFlowReducer from "./slices/cashFlowSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cases: caseReducer,
    documents: documentReducer,
    chat: chatReducer,
    notifications: notificationReducer,
    users: userReducer,
    cashFlow: cashFlowReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;
