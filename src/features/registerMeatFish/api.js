import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {baseQuery} from '../../utils/common'
export const RegisterMeatFishApi = createApi({
  reducerPath: "TournamentData",
  baseQuery,
  endpoints: (builder) => ({
    RegisterTournament: builder.mutation({
      query: (data) => ({
        url: `/api/tournament/add`,
        method: "POST",
        body: data,
      }),
    }),
    UpdateRegisterUser: builder.mutation({
      query: (data) => ({
        url: `/api/update-profile`,
        method: "POST",
        body: data,
      }),
    }),
    GetTournamentEventId: builder.mutation({
      query: (id) => ({
        url: `/api/reg-tournaments?event_id=${id}`,
        method: "GET",
      }),
    }),
    DeleteTournament: builder.mutation({
      query: (id) => ({
        url: `/api/tournament/delete/${id}`,
        method: "DELETE",
      }),
    }),
    EditTournament: builder.mutation({
      query: (data) => {
        const { id, ...rest } = data;
        return {
          url: `/api/tournament/update/${id}`,
          method: "PUT",
          body: rest,
        };
      },
    }),
    
  }),
});

export const {
  useRegisterTournamentMutation,useUpdateRegisterUserMutation , useGetTournamentEventIdMutation,useDeleteTournamentMutation,useEditTournamentMutation
} = RegisterMeatFishApi;
