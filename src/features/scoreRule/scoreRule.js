import { createSlice } from "@reduxjs/toolkit";

export const scoringRuleSlice = createSlice({
  name: "scoringRule",
  initialState: {
    scoringRules: [],
  },
  reducers: {
    setScoringRules: (state, action) => {
      state.scoringRules = action.payload;
    },
  },
});

export const { setScoringRules } = scoringRuleSlice.actions;
export const selectScoringRules = (state) => state.scoringRule.scoringRules;
export default scoringRuleSlice.reducer;
