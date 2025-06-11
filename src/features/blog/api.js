import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../utils/common";

export const blogApi = createApi({
  reducerPath: "blogApi",
  baseQuery,
  endpoints: (builder) => ({
    getAllBlog: builder.mutation({
      query: () => ({
        url: "/blog/get-blogs",
        method: "GET",
      }),
    }),
    getBlogDetails: builder.mutation({
      query: (id) => ({
        url: `/blog/get-blog/${id}`,
        method: "GET",
      }),
    }),
    AddBlogDetails: builder.mutation({
      query: (body) => ({
        url: `blog/create-blog`,
        method: "POST",
        body,
      }),
    }),
    EditBlogDetails: builder.mutation({
      query: ({ id, ...body }) => ({
        url: `/blog/update-blog/${id}`,
        method: "PUT",
        body,
      }),
    }),
    deleteBlog: builder.mutation({
      query: (id) => ({
        url: `/blog/delete-blog/${id}`,
        method: "DELETE",
      }),
    }),
    getAllRSS: builder.mutation({
      query: (id) => ({
        url: `/blog/get-rss-fields/true`,
        method: "GET",
      }),
    }),
    getRSSById: builder.mutation({
      query: (id) => ({
        url: `/blog/get-rss-field/${id}`,
        method: "GET",
      }),
    }),
    getRssBlogBySlug: builder.mutation({
      query: (slug) => ({
        url: `/blog/get-rss-field/slug/${slug}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useGetAllBlogMutation,
  useGetBlogDetailsMutation,
  useAddBlogDetailsMutation,
  useEditBlogDetailsMutation,
  useDeleteBlogMutation,
  useGetAllRSSMutation,
  useGetRSSByIdMutation,
  useGetRssBlogBySlugMutation,
} = blogApi;
