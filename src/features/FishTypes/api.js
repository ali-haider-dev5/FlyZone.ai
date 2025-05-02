import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../utils/common";
import { setData } from './FishTypesSlice'; // Import the action

export const FishTypeApi = createApi({
  reducerPath: "FishTypeApi",
  baseQuery,
  endpoints: (builder) => ({
    GetScoreUpdate: builder.mutation({
      query: (data) => ({
        url: `/registration/burunu-buma/score-status`,
        method: "PUT",
        body: data,
      }),
    }),
    CatchUpUpdate: builder.mutation({
      query: (data) => ({
        url: `/registration/burunu-buma/catch-up-time`,
        method: "PUT",
        body: data,
      }),
    }),

    GetAllEventScoreTournament: builder.mutation({
      query: (eventId) => ({
        url: `/registration/burunu-buma/score-id/${eventId}`,
        method: "GET",
      }),
      async onQueryStarted(eventId, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setData({ eventData: data }));
        } catch (err) {
          console.error("Error fetching event data", err);
        }
      },
    }),
  }),
});

export const { useGetScoreUpdateMutation, useGetAllEventScoreTournamentMutation , useCatchUpUpdateMutation } = FishTypeApi;
