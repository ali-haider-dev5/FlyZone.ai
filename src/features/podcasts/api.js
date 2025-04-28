import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../utils/common";

export const podcastApi = createApi({
  reducerPath: "podcastApi",
  baseQuery,
  endpoints: (builder) => ({
    getPodcasts: builder.mutation({
      query: () => ({
        url: `/podcast/get-podcasts`,
        method: "GET",
      }),
    }),

    addComment: builder.mutation({
      query: (newComment) => ({
        url: `/podcast/add-comment`,
        method: "POST",
        body: newComment,
      }),
    }),
  }),
});

export const { useGetPodcastsMutation, useAddCommentMutation } = podcastApi;
