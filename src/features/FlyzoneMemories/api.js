import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../utils/common";

export const SocialEventsApi = createApi({
  reducerPath: "SocialEventsApi",
  baseQuery,
  endpoints: (builder) => ({
    getSocialEvents: builder.mutation({
      query: () => ({
        url: `/memories/get-social-event`,
        method: "GET",
      }),
    }),

    updateSocialEvent: builder.mutation({
      query: ({ id, data }) => ({
        url: `/memories/update-social-event/${id}`,
        method: "PUT",
        body: data,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      }),
    }),
  }),
});

export const { useGetSocialEventsMutation, useUpdateSocialEventMutation } =
  SocialEventsApi;
