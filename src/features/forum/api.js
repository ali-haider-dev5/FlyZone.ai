import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const ForumApi = createApi({
  reducerPath: "Forum",
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://flyzone.ai/flyzone_laravel',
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
    GetByIdCategory: builder.mutation({
      query: (id) => ({
        url: `/api/forum-categories/${id}`,
        method: "GET",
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
  }),
});

export const {
  useGetCategoryMutation,
  useCreateCategoryMutation,
  useCreateSubCategoryMutation,
  useUpdateForumMutation,
  useDeleteCategoryMutation,
  useGetByIdCategoryMutation
} = ForumApi;
