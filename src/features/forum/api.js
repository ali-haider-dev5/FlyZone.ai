import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {DevbaseUrl} from '../../apis/base'
export const ForumApi = createApi({
  reducerPath: "Forum",
  baseQuery: fetchBaseQuery({
    baseUrl: DevbaseUrl,
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('authToken');
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    GetCategory: builder.mutation({
      query: () => ({
        url: `/api/forum-categories`,
        method: "GET",
      }),
    }),
    GetTypes: builder.mutation({
      query: () => ({
        url: `/api/forum-types`,
        method: "GET",
      }),
    }),
    GetByIdCategory: builder.mutation({
      query: (id) => ({
        url: `/api/forum-categories/${id}`,
        method: "GET",
      }),
    }),
    GetByIdTypes: builder.mutation({
      query: (id) => ({
        url: `/api/forum-subcategories/${id}`,
        method: "GET",
      }),
    }),
    CreateTypes: builder.mutation({
      query: (data) => ({
        url: `/api/forum-types`,
        method: "POST",
        body: data,
      }),
    }),
    CreateCategory: builder.mutation({
      query: (data) => ({
        url: `/api/forum-categories`,
        method: "POST",
        body: data,
      }),
    }),
    CreateSubCategory: builder.mutation({
      query: (data) => ({
        url: `/api/forum-subcategories`,
        method: "POST",
        body: data,
      }),
    }),
    UpdateForum: builder.mutation({
      query: (data) => ({
        url: `/api/forum-categories`,
        method: "POST",
        body: data,
      }),
    }),
    DeleteCategory: builder.mutation({
      query: (data) => ({
        url: `/api/forum-categories/${data}`,
        method: "DELETE",
      }),
    }),
    DeleteTypes: builder.mutation({
      query: (data) => ({
        url: `/api/forum-types/${data}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetCategoryMutation,
  useGetTypesMutation,
  useCreateCategoryMutation,
  useCreateTypesMutation,
  useCreateSubCategoryMutation,
  useUpdateForumMutation,
  useDeleteCategoryMutation,
  useDeleteTypesMutation,
  useGetByIdCategoryMutation,
  useGetByIdTypesMutation
} = ForumApi;
