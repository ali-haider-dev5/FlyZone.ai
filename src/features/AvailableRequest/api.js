import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../utils/common";

export const availabilityRequestApi = createApi({
  reducerPath: "availabilityRequestApi",
  baseQuery,
  tagTypes: ["AvailabilityRequest"],
  endpoints: (builder) => ({
    createAvailabilityRequest: builder.mutation({
      query: (data) => ({
        url: `/boat-availability-request`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: [{ type: "AvailabilityRequest", id: "LIST" }],
    }),

    updateAvailabilityRequest: builder.mutation({
      query: ({ data, id }) => ({
        url: `/boat-availability-request/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "AvailabilityRequest", id },
        { type: "AvailabilityRequest", id: "LIST" },
      ],
    }),

    deleteAvailabilityRequest: builder.mutation({
      query: (id) => ({
        url: `/boat-availability-request/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [
        { type: "AvailabilityRequest", id: "LIST" },
        { type: "AvailabilityRequest", id },
      ],
    }),

    getAvailabilityRequestById: builder.query({
      query: (id) => ({
        url: `/boat-availability-request/id/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [
        { type: "AvailabilityRequest", id },
      ],
    }),
    getAvailabilityRequestByuserId: builder.query({
      query: (id) => ({
        url: `/boat-availability-request/user/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [
        { type: "AvailabilityRequest", id },
      ],
    }),

    getAvailabilityRequests: builder.query({
      query: () => ({
        url: `/all-boats-availability-request`,
        method: "GET",
      }),
      providesTags: (result, error, arg) =>
        result?.boatAvailabilityRequest
          ? [
              { type: "AvailabilityRequest", id: "LIST" },
              ...result.boatAvailabilityRequest.map(({ id }) => ({
                type: "AvailabilityRequest",
                id,
              })),
            ]
          : [{ type: "AvailabilityRequest", id: "LIST" }],
    }),
  }),
});

export const {
  useGetAvailabilityRequestsQuery,
  useCreateAvailabilityRequestMutation,
  useDeleteAvailabilityRequestMutation,
  useGetAvailabilityRequestByIdQuery,
  useGetAvailabilityRequestByuserIdQuery,
  useUpdateAvailabilityRequestMutation,
} = availabilityRequestApi;
