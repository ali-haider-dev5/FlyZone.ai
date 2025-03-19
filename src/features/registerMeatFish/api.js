import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
export const RegisterMeatFishApi = createApi({
  reducerPath: "TournamentData",
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://flyzone.ai/flyzone_laravel',
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('authToken');
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    RegisterTournament: builder.mutation({
      query: () => ({
        url: `/api/tournament/add`,
        method: "POST",
      }),
    }),
    
  }),
});

export const {
  useRegisterTournamentMutation
} = RegisterMeatFishApi;
