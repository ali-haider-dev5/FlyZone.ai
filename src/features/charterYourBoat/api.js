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
    allBoat: builder.query({
      query: () => ({
        url: `/all/boats`,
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
    updateBoat: builder.mutation({
      query: ({data , id}) => ({
        url: `/update-boats/${id}`,
        method: "PUT",
        body: data,
      }),
    }),
    statusBoat: builder.mutation({
      query: ({data , id}) => ({
        url: `/status-boats/${id}`,
        method: "PATCH",
        body: data,
      }),
    }),
    deleteBoat: builder.mutation({
      query: (id) => ({
        url: `/delete-boats/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

// Custom hooks
export const {
  useGetAllBoatQuery,
  useGetOneBoatQuery,
  useAllBoatQuery,
  useGetEventByCatgoryQuery,
  useCreateBoatMutation,
  useUpdateBoatMutation,
  useDeleteBoatMutation,
  useStatusBoatMutation
} = charterBoatApi;
