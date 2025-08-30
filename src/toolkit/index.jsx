import { configureStore } from "@reduxjs/toolkit";
import domikSlice from "./mainDomikSlice";
import domikFavoriteSlice from "./favoriteSlice";
import telegramSlice from "./massage";

export const store = configureStore({
  reducer: {
    domikReducer: domikSlice,
    favoriteReducer: domikFavoriteSlice,
    massageReducer: telegramSlice,
  },
});
