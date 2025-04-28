import { createSlice } from "@reduxjs/toolkit";

export const podcastSlice = createSlice({
  name: "podcast",
  initialState: {
    podcasts: [],
  },
  reducers: {
    setPodcasts: (state, action) => {
      state.podcasts = action.payload;
    },
  },
});

export const { setPodcasts } = podcastSlice.actions;
export const selectPodcasts = (state) => state.podcast.podcasts;
export default podcastSlice.reducer;
