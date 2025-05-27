import { createSlice } from "@reduxjs/toolkit";

export const availabilityRequestSlice = createSlice({
  name: "availabilityRequest",
  initialState: {
    availabilityRequests: [],
  },
  reducers: {
    setAvailabilityRequests: (state, action) => {
      state.availabilityRequests = action.payload;
    },
  },
});

export const { setAvailabilityRequests } = availabilityRequestSlice.actions;
export const selectAvailabilityRequests = (state) => state.availabilityRequest.availabilityRequests;
export default availabilityRequestSlice.reducer;