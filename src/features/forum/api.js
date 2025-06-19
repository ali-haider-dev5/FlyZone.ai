import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../utils/common";

export const ForumApi = createApi({
  reducerPath: "Forum",
  baseQuery,
  endpoints: (builder) => ({
    GetCategory: builder.mutation({
      query: () => ({
        url: `/forum/topic/all`,
        method: "GET",
      }),
    }),
    GetCategoryGroup: builder.mutation({
      query: () => ({
        url: `/forum/category-group/all`,
        method: "GET",
      }),
    }),
    GetTypes: builder.mutation({
      query: () => ({
        url: `/forum/categorys/all`,
        method: "GET",
      }),
    }),
    GetTopics: builder.mutation({
      query: () => ({
        url: `/forum/topic/all`,
        method: "GET",
      }),
    }),
    GetTopicsById: builder.mutation({
      query: (id) => ({
        url: `/forum/topic/${id}`,
        method: "GET",
      }),
    }),
    GetByIdCategory: builder.mutation({
      query: (id) => ({
        url: `/forum/category/${id}`,
        method: "GET",
      }),
    }),
    GetTopicByCategoryId: builder.mutation({
      query: (id) => ({
        url: `/forum/topic-by-category/${id}`,
        method: "GET",
      }),
    }),
    GetByIdThreads: builder.mutation({
      query: (id) => ({
        url: `/thread/${id}`,
        method: "GET",
      }),
    }),
    GetByIdTypes: builder.mutation({
      query: (id) => ({
        url: `/forum-subcategories/${id}`,
        method: "GET",
      }),
    }),
    EditFormCategory: builder.mutation({
      query: ({ id, title }) => {    
        return {
          url: `/forum/update-category/${id}`,
          method: "PUT",
          body: { title },
        };
      },
    }),
    EditCategoryTypes: builder.mutation({
      query: ({ id, title, category }) => {
        return {
          url: `forum/update-topic/${id}`,
          method: "PUT",
          body: {
            title,
            category,
          },
        };
      },
    }),

    GetSubCategory: builder.mutation({
      query: (value) => ({
        url: `/forum-subcategories?name=${value}`,
        method: "GET",
      }),
    }),
    CreateTypes: builder.mutation({
      query: (data) => ({
        url: `/forum/category/create`,
        method: "POST",
        body: data,
      }),
    }),
    CreateTopic: builder.mutation({
      query: (data) => ({
        url: `/forum/topic/create`,
        method: "POST",
        body: data,
      }),
    }),
    GetOneThreadComments: builder.mutation({
      query: (id) => ({
        url: `/thread/${id}`,
        method: "GET",
      }),
    }),

    GetThreadRepliesComments: builder.mutation({
      query: (id) => ({
        url: `/thread/comments/${id}`,
        method: "GET",
      }),
    }),
    CreateSubCategory: builder.mutation({
      query: (data) => ({
        url: `/forum/create`,
        method: "POST",
        body: data,
      }),
    }),
    CreateThread: builder.mutation({
      query: (data) => ({
        url: `/thread/create`,
        method: "POST",
        body: data,
      }),
    }),
    CreateComment: builder.mutation({
      query: ({ id, data }) => ({
        url: `/thread/comment/create/${id}`,
        method: "POST",
        body: data,
      }),
    }),
    UpdateForum: builder.mutation({
      query: (data) => ({
        url: `/forum-categories`,
        method: "POST",
        body: data,
      }),
    }),
    DeleteCategory: builder.mutation({
      query: (id) => ({
        url: `/forum/category/delete/${id}`,
        method: "DELETE",
      }),
    }),
    DeleteTypes: builder.mutation({
      query: (id) => ({
        url: `/forum/delete-category/${id}`,
        method: "DELETE",
      }),
    }),
    GetForumsTypes: builder.mutation({
      query: (id) => ({
        url: `/forum/id/${id}`,
        method: "GET",
      }),
    }),
    CommentDelete: builder.mutation({
      query: (id) => ({
        url: `/thread/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetCategoryMutation,
  useGetCategoryGroupMutation,
  useGetTypesMutation,
  useGetTopicsMutation,
  useGetTopicsByIdMutation,
  useGetByIdThreadsMutation,
  useGetTopicByCategoryIdMutation,
  useCreateTopicMutation,
  useCreateTypesMutation,
  useCreateSubCategoryMutation,
  useCreateThreadMutation,
  useUpdateForumMutation,
  useDeleteCategoryMutation,
  useDeleteTypesMutation,
  useGetByIdCategoryMutation,
  useGetByIdTypesMutation,
  useCreateCommentMutation,
  useGetOneThreadCommentsMutation,
  useGetSubCategoryMutation,
  useGetForumsTypesMutation,
  useGetThreadRepliesCommentsMutation,
  useEditFormCategoryMutation,
  useEditCategoryTypesMutation,
  useCommentDeleteMutation,
} = ForumApi;
