import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../utils/common";

export const scoringRuleApi = createApi({
  reducerPath: "scoringRuleApi",
  baseQuery,
  endpoints: (builder) => ({
    getAllScoringRules: builder.mutation({
      query: () => ({
        url: `/score/all`,
        method: "GET",
      }),
    }),

    getScoringRuleById: builder.mutation({
      query: (id) => ({
        url: `/score/${id}`,
        method: "GET",
      }),
    }),

    createScoringRule: builder.mutation({
      query: (newRuleData) => ({
        url: `/score/create`,
        method: "POST",
        body: newRuleData,
      }),
    }),

    updateScoringRule: builder.mutation({
      query: ({ id, payload }) => ({
        url: `/score/update/${id}`,
        method: "PUT",
        body: payload,
      }),
    }),

    deleteScoringRule: builder.mutation({
      query: (id) => ({
        url: `/score/delete/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetAllScoringRulesMutation,
  useGetScoringRuleByIdMutation,
  useCreateScoringRuleMutation,
  useUpdateScoringRuleMutation,
  useDeleteScoringRuleMutation,
} = scoringRuleApi;