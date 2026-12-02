"use client";

import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { DemoSubmissionItem } from "@/app/api/demo/route";
import { useApiMutation, useApiQuery } from "@/hooks/use-api";
import { apiGet, apiPost } from "@/services/api-client";
import { QUERY_KEYS } from "@/services/query-keys";
import type { ApiResponse } from "@/types/api.types";
import type { DemoFormValues } from "@/features/starter-demo/schemas/demo-form.schema";

export type CreateDemoItemPayload = Omit<DemoFormValues, "termsAccepted">;

export function useDemoItemsQuery() {
  return useApiQuery({
    queryKey: QUERY_KEYS.demo.list(),
    queryFn: async () => {
      const response = await apiGet<ApiResponse<DemoSubmissionItem[]>>("/demo");
      return response.data;
    },
  });
}

export function useCreateDemoItemMutation() {
  const queryClient = useQueryClient();

  return useApiMutation<
    ApiResponse<DemoSubmissionItem>,
    CreateDemoItemPayload
  >({
    mutationFn: (payload) =>
      apiPost<ApiResponse<DemoSubmissionItem>, CreateDemoItemPayload>(
        "/demo",
        payload,
      ),
    onSuccess: async (response) => {
      toast.success(response.message ?? "Record saved successfully.");
      await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.demo.all });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
}
