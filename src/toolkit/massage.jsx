import { createSlice } from "@reduxjs/toolkit";

const telegramSlice = createSlice({
  name: "TELEGRAM",
  initialState: {
    messages: [],
  },
  reducers: {
    addMessage(state, action) {
      state.messages.push(action.payload);
    },
  },
});

export const { addMessage } = telegramSlice.actions;
export default telegramSlice.reducer;
