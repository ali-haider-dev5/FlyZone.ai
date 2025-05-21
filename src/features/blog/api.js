import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../utils/common";

export const blogApi = createApi({
  reducerPath: "blogApi",
  baseQuery,
  endpoints: (builder) => ({
    getAllBlog: builder.mutation({
      query: () => ({
        url: "/blog/get-blogs", // <-- relative to baseUrl
        method: "GET",
      }),
    }),
    getBlogDetails: builder.mutation({
      query: (id) => ({
        url: `/blog/get-blog/${id}`,
        method: "GET",
      }),
    }),
  }),
});

export const { useGetAllBlogMutation,useGetBlogDetailsMutation } = blogApi;

