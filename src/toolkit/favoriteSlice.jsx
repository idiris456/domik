import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  favorite: [],
};

export const domikFavoriteSlice = createSlice({
  name: "FAVORITE",
  initialState,
  reducers: {
    addToFavorite(state, action) {
      let someFav = state.favorite.some((el) => el._id === action.payload._id);
      if (!someFav) {
        let res = [...state.favorite, action.payload];
        state.favorite = res;
        localStorage.setItem("favorite", JSON.stringify(res));
      } else {
        let deleteFav = state.favorite.filter(
          (el) => el._id !== action.payload._id
        );
        state.favorite = deleteFav;
        localStorage.setItem("favorite", JSON.stringify(deleteFav));
      }
    },
  },
});
export const { addToFavorite } = domikFavoriteSlice.actions;
export default domikFavoriteSlice.reducer;
