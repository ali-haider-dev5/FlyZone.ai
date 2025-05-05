import { createSlice } from "@reduxjs/toolkit";

export const SocialEventSlice = createSlice({
  name: "SocialEvents",
  initialState: {
    socialEvents: null,
  },
  reducers: {
    setSocialEvents: (state, action) => {
      state.socialEvents = action.payload;
    },
  },
});

export const { setSocialEvents } = SocialEventSlice.actions;
export const selectSocialEvents = (state) => state.SocialEvents.socialEvents;
export default SocialEventSlice.reducer;
