import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../utils/common";

export const TournamentApi = createApi({
  reducerPath: "Tournament",
  baseQuery,
  endpoints: (builder) => ({
    GetTournament: builder.mutation({
      query: () => ({
        url: `/tournaments`,
        method: "GET",
      }),
    }),

    CreateTournament: builder.mutation({
      query: (data) => ({
        url: `/create-tournament`,
        method: "POST",
        body: data,
      }),
    }),

    UpdateTournament: builder.mutation({
      query: (data) => ({
        url: `/update-tournament`,
        method: "POST",
        body: data,
      }),
    }),

    DeleteTournament: builder.mutation({
      query: (data) => ({
        url: `/tournaments/${data}`,
        method: "DELETE",
      }),
    }),

    EventforPaymentTournament: builder.mutation({
      query: (data) => ({
        url: `api/tournament/add`,
        method: "POST",
        body: data,
      }),
    }),

    DeleteRegTournament: builder.mutation({
      query: (id) => ({
        url: `/tournament/delete/${id}`,
        method: "DELETE",
      }),
    }),

    EditRegTournament: builder.mutation({
      query: (data) => {
        const { id, ...rest } = data;
        return {
          url: `/tournament/update/${id}`,
          method: "PUT",
          body: rest,
        };
      },
    }),

    GetAllTournamentForAdmin: builder.mutation({
      query: () => ({
        url: `/tournament/get-all-tournament-categories`,
        method: "GET",
      }),
    }),
    GetAllTournamentEventForAdmin: builder.mutation({
      query: () => ({
        url: `/tournament/get-all-tournament-events`,
        method: "GET",
      }),
    }),

    CreateTournamentForAdmin: builder.mutation({
      query: (data) => ({
        url: `/tournament/create-tournament-category`,
        method: "POST",
        body: data,
      }),
    }),
    DeleteTournamentForAdmin: builder.mutation({
      query: (id) => ({
        url: `/tournament/delete-tournament-category/${id}`,
        method: "DELETE",
      }),
    }),
    CreateTournamentEventForAdmin: builder.mutation({
      query: (data) => ({
        url: `/tournament/create-tournament-event`,
        method: "POST",
        body: data,
      }),
    }),

    CreateTournamentCategoryForAdmin: builder.mutation({
      query: (id) => ({
        url: `/tournament/get-tournament-category/${id}`,
        method: "GET",
      }),
    }),
    DeleteTournamentCategoryForAdmin: builder.mutation({
      query: (id) => ({
        url: `/tournament/delete-tournament-event/${id}`,
        method: "DELETE",
      }),
    }),
    GetAllTournamentEvent: builder.mutation({
      query: (id) => ({
        url: `/tournament/get-all-tournament-events`,
        method: "GET",
      }),
    }),
    GetTournamentEventById: builder.mutation({
      query: (id) => ({
        url: `/tournament/get-tournament-event/${id}`,
        method: "GET",
      }),
    }),
    UpdateTournamentEventById: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/tournament/update-tournament-event?id=${encodeURIComponent(id)}`,
        method: "PUT",
        body: payload,
      }),
    }),
    GetAllScore: builder.mutation({
      query: () => ({
        url: `/score/all`,
        method: "GET",
      }),
    }),

    GetAllTournamentRegistration: builder.mutation({
      query: (id) => ({
        url: `/get-registerations-by-tournamentId/${id}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useGetTournamentMutation,
  useCreateTournamentMutation,
  useUpdateTournamentMutation,
  useDeleteTournamentMutation,
  useDeleteRegTournamentMutation,
  useEditRegTournamentMutation,
  useDeleteTournamentForAdminMutation,
  useEventforPaymentTournamentMutation,
  useGetAllTournamentForAdminMutation,
  useCreateTournamentForAdminMutation,
  useCreateTournamentCategoryForAdminMutation,
  useDeleteTournamentCategoryForAdminMutation,
  useCreateTournamentEventForAdminMutation,
  useGetAllTournamentEventMutation,
  useGetAllTournamentEventForAdminMutation,
  useGetTournamentEventByIdMutation,
  useUpdateTournamentEventByIdMutation,
  useGetAllScoreMutation,
  useGetAllTournamentRegistrationMutation
} = TournamentApi;
