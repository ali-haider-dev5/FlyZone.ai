import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
<<<<<<< HEAD
<<<<<<< HEAD
import { productionBaseUrl , DevbaseUrl } from "../../apis/base";
=======
import {baseQuery} from '../../utils/common';
=======
import { baseQuery } from "../../utils/common";
>>>>>>> 2913daa (Create MyProfile section dynamic by integrating apis)

>>>>>>> 2ff50bc ( Node js flyzone migration completed)
export const userApi = createApi({
  reducerPath: "userApi",
  baseQuery,
  endpoints: (builder) => ({
    LoginUser: builder.mutation({
      query: (data) => ({
        url: `/auth/login`,
        method: "POST",
        body: data,
      }),
    }),
<<<<<<< HEAD
=======
    GetOneUser: builder.mutation({
      query: ({ token, id }) => ({
        url: `/user/${id}`,
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    }),
    GetAllUser: builder.mutation({
      query: ({ token }) => ({
        url: `/user/all`,
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    }),
    UpdateUser: builder.mutation({
      query: ({ data, token, userId }) => ({
        url: `/user/update?userId=${userId}`,
        method: "PUT",
        body: data,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    }),
>>>>>>> 2ff50bc ( Node js flyzone migration completed)
    RegisterUser: builder.mutation({
      query: (data) => ({
        url: `/auth/register`,
        method: "POST",
        body: data,
      }),
    }),
    AddMemeber: builder.mutation({
      query: ({ data, token }) => ({
        url: `/registration/add-team-members`,
        method: "POST",
        body: data,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    }),
    DeleteMemeber: builder.mutation({
      query: ({ data, token }) => ({
        url: `/registration/remove-team-members`,
        method: "POST",
        body: data,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    }),
    GetEventBySlug: builder.mutation({
      query: (slug) => ({
        url: `/tournament/get-tournament-event/slug/${slug}`,
        method: "GET",
      }),
    }),
    uploadImage: builder.mutation({
      query: ({ data, token }) => ({
        url: `/upload/image`,
        method: "POST",
        body: data,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    }),
    VerifyOtp: builder.mutation({
      query: ({ finalOtp, token }) => ({
        url: `/auth/verification/${finalOtp}`,
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    }),
<<<<<<< HEAD
  }),
});

export const { useLoginUserMutation, useRegisterUserMutation , useVerifyOtpMutation } = userApi;
=======
    ResendOtp: builder.mutation({
      query: (data) => ({
        url: `/auth/send-otp`,
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const {
  useLoginUserMutation,
  useRegisterUserMutation,
  useResendOtpMutation,
  useVerifyOtpMutation,
  useUpdateUserMutation,
  useGetOneUserMutation,
  useAddMemeberMutation,
  useGetAllUserMutation,
  useGetEventBySlugMutation,
  useUploadImageMutation,
  useDeleteMemeberMutation,
} = userApi;
>>>>>>> 2ff50bc ( Node js flyzone migration completed)
