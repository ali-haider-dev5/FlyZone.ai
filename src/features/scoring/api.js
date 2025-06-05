import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../utils/common";

export const scoringApi = createApi({
  reducerPath: "scoringApi",
  baseQuery,
  endpoints: (builder) => ({
    getAllScorings: builder.mutation({
      query: () => ({
        url: `/score/all`,
        method: "GET",
      }),
    }),
    getAllDayScorings: builder.mutation({
      query: ({ eventId }) => ({
        url: `/score/get-event-day-scores/${eventId}`,
        method: "GET",
      }),
    }),

    getScoringById: builder.mutation({
      query: ({ captainId, eventId }) => ({
        url: `/score/get-event-scores/${captainId}/${eventId}`,
        method: "GET",
      }),
    }),

    createScoring: builder.mutation({
      query: (newData) => ({
        url: `/score/create-event-score`,
        method: "POST",
        body: newData,
      }),
    }),

    updateScoring: builder.mutation({
      query: ({ id, payload }) => ({
        url: `/score/update-event-score/${id}`,
        method: "PUT",
        body: payload,
      }),
    }),

    deleteScoring: builder.mutation({
      query: ({id, scoreId}) => ({
        url: `/score/remove-event-score/${id}/${scoreId}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetAllScoringsMutation,
  useGetAllDayScoringsMutation,
  useGetScoringByIdMutation,
  useCreateScoringMutation,
  useUpdateScoringMutation,
  useDeleteScoringMutation,
} = scoringApi;
