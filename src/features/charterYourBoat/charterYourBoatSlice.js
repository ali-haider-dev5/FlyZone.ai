import { createSlice } from "@reduxjs/toolkit";

export const charterBoatSlice = createSlice({
  name: "charterBoat",
  initialState: {
    charterBoats: [],
  },
  reducers: {
    setCharterBoats: (state, action) => {
      state.charterBoats = action.payload;
    },
  },
});

export const { setCharterBoats } = charterBoatSlice.actions;
export const selectCharterBoats = (state) => state.charterBoat.charterBoats;
export default charterBoatSlice.reducer;
