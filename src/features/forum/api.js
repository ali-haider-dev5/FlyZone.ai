import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { DevbaseUrl } from '../../apis/base';
import {baseQuery} from '../../utils/common';

export const ForumApi = createApi({
  reducerPath: "Forum",
  baseQuery,
  endpoints: (builder) => ({
    GetCategory: builder.mutation({
      query: () => ({
        url: `/forum/category/all`,
        method: "GET",
      }),
    }),
    GetTypes: builder.mutation({
      query: () => ({
        url: `/forum/type/all`,
        method: "GET",
      }),
    }),
    GetByIdCategory: builder.mutation({
      query: (id) => ({
        url: `/forum/category/${id}`,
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
    EditForumsTypes: builder.mutation({
      query: ({ id, title }) => {    
        return {
          url: `forum/type/update/${id}`,
          method: "PUT",
          body: { title },
        };
      },
    }),
    EditCategoryTypes: builder.mutation({
      query: ({ id, title, forumType }) => {
        return {
          url: `/forum/category/update/${id}`,
          method: "PUT",
          body: {
            title,
            forumType,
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
        url: `/forum/type/create`,
        method: "POST",
        body: data,
      }),
    }),
    CreateCategory: builder.mutation({
      query: (data) => ({
        url: `/forum/category/create`,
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
      query: ({id,data}) => ({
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
        url: `/forum/type/delete/${id}`,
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
  useGetTypesMutation,
  useGetByIdThreadsMutation,
  useCreateCategoryMutation,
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
  useEditForumsTypesMutation,
  useEditCategoryTypesMutation,
  useCommentDeleteMutation,
} = ForumApi;
