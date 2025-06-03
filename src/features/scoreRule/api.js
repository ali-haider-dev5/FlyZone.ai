import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../utils/common";

export const scoringRuleApi = createApi({
  reducerPath: "scoringRuleApi",
  baseQuery,
  tagTypes: ["ScoringRule"],
  endpoints: (builder) => ({
    getAllScoringRules: builder.query({
      query: () => ({
        url: `/score/all`,
        method: "GET",
      }),
      providesTags: [{ type: "ScoringRule", id: "LIST" }],
    }),

    getScoringRuleById: builder.query({
      query: (id) => ({
        url: `/score/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "ScoringRule", id }],
    }),

    createScoringRule: builder.mutation({
      query: (newRuleData) => ({
        url: `/score/create`,
        method: "POST",
        body: newRuleData,
      }),
      invalidatesTags: [{ type: "ScoringRule", id: "LIST" }],
    }),

    updateScoringRule: builder.mutation({
      query: ({ id, payload }) => ({
        url: `/score/update/${id}`,
        method: "PUT",
        body: payload,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "ScoringRule", id },
        { type: "ScoringRule", id: "LIST" },
      ],
    }),

    deleteScoringRule: builder.mutation({
      query: (id) => ({
        url: `/score/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [
        { type: "ScoringRule", id },
        { type: "ScoringRule", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetAllScoringRulesQuery,
  useGetScoringRuleByIdQuery,
  useCreateScoringRuleMutation,
  useUpdateScoringRuleMutation,
  useDeleteScoringRuleMutation,
} = scoringRuleApi;