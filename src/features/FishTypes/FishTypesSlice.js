import { createSlice } from "@reduxjs/toolkit";

export const FishTypes = createSlice({
  name: "fishType",
  initialState: {
    data: null,
  },
  reducers: {
    setData: (state, action) => {
      state.data = action.payload.eventData;
    },
  },
});

export const { setData } = FishTypes.actions;
export const selectFishTypes = (state) => state.fishType.data;

export default FishTypes.reducer;
