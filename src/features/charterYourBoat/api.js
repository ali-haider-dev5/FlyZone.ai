import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../utils/common";

export const charterBoatApi = createApi({
  reducerPath: "charterBoatApi",
  baseQuery,
  tagTypes: ["BoatAvailabilityRequests", "Boat", "Event"],
  endpoints: (builder) => ({
    createBoat: builder.mutation({
      query: (data) => ({
        url: `/create-your-boat`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: [{ type: "Boat", id: "LIST1" }],
    }),

    getAllBoat: builder.query({
      query: (id) => ({
        url: `/get-all-boats/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, arg) =>
        result?.listings
          ? [
              { type: "Boat", id: "LIST1" },
              ...result.listings.map(({ id }) => ({ type: "Boat", id })),
            ]
          : [{ type: "Boat", id: "LIST1" }],
    }),

    getOneBoat: builder.query({
      query: (id) => ({
        url: `/get-boats/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "Boat", id }],
    }),

    getEventByCatgory: builder.query({
      query: (id, params) => ({
        url: `/registration/get-event-by-category/${id}?category=captain`,
        method: "GET",
      }),
    }),

    allBoat: builder.query({
      query: () => ({
        url: `/all/boats`,
        method: "GET",
      }),
      providesTags: [{ type: "Boat", id: "LIST_ALL_BOATS" }],
    }),

    availableBoat: builder.mutation({
      query: (data) => ({
        url: `/boat-availability-request`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: [{ type: "BoatAvailabilityRequests", id: "LIST" }],
    }),

     updateAvailableBoat: builder.mutation({
      query: ({ data, id }) => ({
        url: `/boat-availability-request/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "BoatAvailabilityRequests", id },
        { type: "BoatAvailabilityRequests", id: "LIST" },
      ],
    }),
    deleteAvailableBoat: builder.mutation({
      query: (id) => ({
        url: `/boat-availability-request/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [
        { type: "BoatAvailabilityRequests", id: "LIST" },
        { type: "BoatAvailabilityRequests", id },
      ],
    }),

     allAvailableBoatById: builder.query({
      query: (id) => ({
        url: `/boat-availability-request/id/${id}`,
        method: "GET",
      }),
    }),


    allAvailableBoat: builder.query({
      query: () => ({
        url: `/all-boats-availability-request`,
        method: "GET",
      }),
      providesTags: (result, error, arg) =>
        result?.boatAvailabilityRequest
          ? [
              { type: "BoatAvailabilityRequests", id: "LIST" },
              ...result.boatAvailabilityRequest.map(({ id }) => ({ type: "BoatAvailabilityRequests", id })),
            ]
          : [{ type: "BoatAvailabilityRequests", id: "LIST" }],
    }),

    updateBoat: builder.mutation({
      query: ({ data, id }) => ({
        url: `/update-boats/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Boat", id },
        { type: "Boat", id: "LIST1" },
        { type: "Boat", id: "LIST_ALL_BOATS" }
      ],
    }),

    statusBoat: builder.mutation({
      query: ({ data, id }) => ({
        url: `/status-boats/${id}`,
        method: "PATCH",
        body: data,
      }),
      
      invalidatesTags: (result, error, { id }) => [
        { type: "Boat", id },
        { type: "Boat", id: "LIST1" },
        { type: "Boat", id: "LIST_ALL_BOATS" },
      ],
    }),


    deleteBoat: builder.mutation({
      query: (id) => ({
        url: `/delete-boats/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [
        { type: "Boat", id },
        { type: "Boat", id: "LIST1" },
        { type: "Boat", id: "LIST_ALL_BOATS" },
      ],
    }),
  }),
});

export const {
  useGetAllBoatQuery,
  useGetOneBoatQuery,
  useAllBoatQuery,
  useAllAvailableBoatQuery,
  useGetEventByCatgoryQuery,
  useAvailableBoatMutation,
  useCreateBoatMutation,
  useUpdateBoatMutation,
  useDeleteBoatMutation,
  useDeleteAvailableBoatMutation,
  useStatusBoatMutation,
  useAllAvailableBoatByIdQuery,
  useUpdateAvailableBoatMutation
} = charterBoatApi;