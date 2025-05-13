import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../utils/common";

export const charterBoatApi = createApi({
  reducerPath: "charterBoatApi",
  baseQuery,
  endpoints: (builder) => ({
    getAllBoat: builder.query({
      query: (id) => ({
        url: `/get-all-boats/${id}`,
        method: "GET",
      }),
    }),
    getOneBoat: builder.query({
      query: (id) => ({
        url: `/get-boats/${id}`,
        method: "GET",
      }),
    }),
    getEventByCatgory: builder.query({
      query: (id , params) => ({
        url: `/registration/get-event-by-category/${id}?category=captain`,
        method: "GET",
      }),
    }),

    createBoat: builder.mutation({
      query: (data) => ({
        url: `/create-your-boat`,
        method: "POST",
        body: data,
      }),
    }),
  }),
});

// Custom hooks
export const {
  useGetAllBoatQuery,
  useGetOneBoatQuery,
  useGetEventByCatgoryQuery,
  useCreateBoatMutation
} = charterBoatApi;
