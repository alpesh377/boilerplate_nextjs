"use client";

import {
  useMutation,
  useQuery,
  type QueryKey,
  type UseMutationOptions,
  type UseMutationResult,
  type UseQueryOptions,
  type UseQueryResult,
} from "@tanstack/react-query";
import type { ApiError } from "@/types/api.types";

export function useApiQuery<
  TQueryFnData,
  TData = TQueryFnData,
  TQueryKey extends QueryKey = QueryKey,
>(
  options: UseQueryOptions<TQueryFnData, ApiError, TData, TQueryKey>,
): UseQueryResult<TData, ApiError> {
  return useQuery<TQueryFnData, ApiError, TData, TQueryKey>(options);
}

export function useApiMutation<
  TData,
  TVariables = void,
  TContext = unknown,
>(
  options: UseMutationOptions<TData, ApiError, TVariables, TContext>,
): UseMutationResult<TData, ApiError, TVariables, TContext> {
  return useMutation<TData, ApiError, TVariables, TContext>(options);
}
