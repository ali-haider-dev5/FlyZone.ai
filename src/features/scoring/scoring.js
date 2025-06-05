import { createSlice } from "@reduxjs/toolkit";

export const scoringSlice = createSlice({
  name: "scoring",
  initialState: {
    scorings: [],
  },
  reducers: {
    setScorings: (state, action) => {
      state.scorings = action.payload;
    },
  },
});

export const { setScorings } = scoringSlice.actions;
export const selectScorings = (state) => state.scoring.scorings;
export default scoringSlice.reducer;
