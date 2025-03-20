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
    
    
  }),
});

export const {
  useRegisterTournamentMutation,useUpdateRegisterUserMutation
} = RegisterMeatFishApi;
