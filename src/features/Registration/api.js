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
    getRegisterationsForTournament: builder.mutation({
      query: (userId) => ({
        url: `/get-registerations-by-userId/${userId}`,
        method: "GET",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      }),
    }),
    getRegisterationsByTeamMembersForTournament: builder.mutation({
      query: (userId) => ({
        url: `/get-registerations-by-teamMemberId/${userId}`,
        method: "GET",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      }),
    }),
    getMyRegisterationsForTournament: builder.mutation({
      query: (eventId) => ({
        url: `/get-my-registerations/${eventId}`,
        method: "GET",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      }),
    }),

    addTeamMemebersForTournament: builder.mutation({
      query: ({ eventId, memberIds }) => ({
        url: `/add-team-members`,
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
          "Content-Type": "application/json",
        },
        body: { eventId, memberIds },
      }),
    }),
    removeTeamMemebersForTournament: builder.mutation({
      query: ({ eventId, teamMemberId }) => ({
        url: `/remove-team-members`,
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
          "Content-Type": "application/json",
        },
        body: { eventId, teamMemberId },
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
  useGetRegisterationsForTournamentMutation,
  useGetRegisterationsByTeamMembersForTournamentMutation,
  useGetMyRegisterationsForTournamentMutation,
  useAddTeamMemebersForTournamentMutation,
  useRemoveTeamMemebersForTournamentMutation,
} = RegistrationApi;
