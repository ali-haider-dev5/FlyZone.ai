import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const userApi = createApi({
  reducerPath: "user",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://flyzone.ai/",
  }),
  endpoints: (builder) => ({
    createUser: builder.mutation({
      query: (data) => ({
        url: `/user`,
        method: 'POST', 
        body: data
      }),
    }),
  }),
});

export const { usecreateUserMutation } = userApi;
