import { QueryClient } from "@tanstack/react-query";
import { isApiError } from "@/utils/error-handler";

const DEFAULT_STALE_TIME_MS = 60 * 1000;
const DEFAULT_GC_TIME_MS = 5 * 60 * 1000;
const MAX_RETRY_ATTEMPTS = 2;

export function makeQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: DEFAULT_STALE_TIME_MS,
        gcTime: DEFAULT_GC_TIME_MS,
        refetchOnWindowFocus: false,
        retry: (failureCount, error) => {
          if (isApiError(error) && error.statusCode >= 400 && error.statusCode < 500) {
            return false;
          }
          return failureCount < MAX_RETRY_ATTEMPTS;
        },
      },
      mutations: {
        retry: false,
      },
    },
  });
}
