import type { PaginationParams } from "@/types/api.types";

export const QUERY_KEYS = {
  auth: {
    all: ["auth"] as const,
    me: () => [...QUERY_KEYS.auth.all, "me"] as const,
  },
  health: {
    all: ["health"] as const,
    status: () => [...QUERY_KEYS.health.all, "status"] as const,
  },
  demo: {
    all: ["demo"] as const,
    list: (params?: PaginationParams) =>
      [...QUERY_KEYS.demo.all, "list", params ?? {}] as const,
    detail: (id: string) => [...QUERY_KEYS.demo.all, "detail", id] as const,
  },
} as const;
