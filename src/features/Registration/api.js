import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../utils/common";
export const RegistrationApi = createApi({
  reducerPath: "TournamentApi",
  baseQuery,
  endpoints: (builder) => ({
    getTournamentBySlug: builder.query({
      query: (eventName) => ({
        url: `/tournament/get-tournament-event/slug/${eventName}`,
        method: "GET",
      }),
    }),
    getAllRegisterTournament: builder.mutation({
      query: (eventId) => ({
        url: `registration/all/${eventId}`,
        method: "GET",
      }),
    }),
    getAllAvailableBoats: builder.mutation({
      query: (eventId) => ({
        url: `available-boats/event/${eventId}`,
        method: "GET",
      }),
    }),
    getAllPaymentDetails: builder.mutation({
      query: () => ({
        url: `/get-all-payments`,
        method: "GET",
      }),
    }),

    // registerForTournament: builder.mutation({
    //   query: (eventId) => ({
    //     url: `/registration/burunu-buma`,
    //     method: "POST",
    //     body: { eventId },
    //     headers: {
    //       Authorization: `Bearer ${localStorage.getItem("authToken")}`,
    //     },
    //   }),
    getAlldynamicRegisterTournament: builder.mutation({
      query: (eventId) => ({
        url: `get-registerations/${eventId}`,
        method: "GET",
      }),
    }),

    registerForTournament: builder.mutation({
      query: (data) => ({
        url: `/general-registeration`,
        method: "POST",
        body: data,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      }),
    }),
  }),
});

export const {
  useGetTournamentBySlugQuery,
  useRegisterForTournamentMutation,
  useGetAllRegisterTournamentMutation,
  useGetAllAvailableBoatsMutation,
  useGetAlldynamicRegisterTournamentMutation,
  useGetAllPaymentDetailsMutation,
} = RegistrationApi;
