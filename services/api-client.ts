import axios, {
  isAxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
} from "axios";
import { ENV } from "@/utils/env";
import { normalizeApiError } from "@/utils/error-handler";

type AccessTokenGetter = () => string | null;

export interface AuthInterceptorHandlers {
  onRefreshToken: () => Promise<string | null>;
  onAuthFailure: () => void;
  ignoredPaths?: readonly string[];
}

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
  skipAuthRefresh?: boolean;
}

interface QueuedRequest {
  resolve: (token: string | null) => void;
  reject: (error: unknown) => void;
}

let getAccessToken: AccessTokenGetter = () => null;
let authHandlers: AuthInterceptorHandlers | null = null;
let isRefreshing = false;
let pendingQueue: QueuedRequest[] = [];

const DEFAULT_IGNORED_REFRESH_PATHS = [
  "/auth/login",
  "/auth/register",
  "/auth/refresh",
  "/auth/forgot-password",
  "/auth/reset-password",
] as const;

function flushPendingQueue(error: unknown, token: string | null): void {
  pendingQueue.forEach((entry) => {
    if (error) {
      entry.reject(error);
    } else {
      entry.resolve(token);
    }
  });
  pendingQueue = [];
}

function shouldSkipRefresh(config: RetryableRequestConfig): boolean {
  if (config.skipAuthRefresh || config._retry) {
    return true;
  }

  const requestUrl = config.url ?? "";
  const ignoredPaths =
    authHandlers?.ignoredPaths ?? DEFAULT_IGNORED_REFRESH_PATHS;

  return ignoredPaths.some((path) => requestUrl.includes(path));
}

/**
 * Registers a token provider used by the request interceptor to attach
 * Bearer credentials without coupling the HTTP client to a specific store.
 */
export function setAccessTokenGetter(getter: AccessTokenGetter): void {
  getAccessToken = getter;
}

/**
 * Registers single-flight 401 token refresh handlers for authenticated API calls.
 */
export function configureAuthInterceptor(
  handlers: AuthInterceptorHandlers,
): void {
  authHandlers = handlers;
}

export const apiClient: AxiosInstance = axios.create({
  baseURL: ENV.NEXT_PUBLIC_API_URL,
  timeout: ENV.NEXT_PUBLIC_API_TIMEOUT_MS,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: unknown) => Promise.reject(normalizeApiError(error)),
);

apiClient.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!isAxiosError(error) || !error.config || !authHandlers) {
      return Promise.reject(normalizeApiError(error));
    }

    const originalRequest = error.config as RetryableRequestConfig;
    const status = error.response?.status;

    if (status !== 401 || shouldSkipRefresh(originalRequest)) {
      return Promise.reject(normalizeApiError(error));
    }

    if (isRefreshing) {
      return new Promise<string | null>((resolve, reject) => {
        pendingQueue.push({ resolve, reject });
      })
        .then((newToken) => {
          if (newToken) {
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
          }
          return apiClient(originalRequest);
        })
        .catch((queueError: unknown) =>
          Promise.reject(normalizeApiError(queueError)),
        );
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      const refreshedToken = await authHandlers.onRefreshToken();
      if (!refreshedToken) {
        flushPendingQueue(error, null);
        authHandlers.onAuthFailure();
        return Promise.reject(normalizeApiError(error));
      }

      flushPendingQueue(null, refreshedToken);
      originalRequest.headers.Authorization = `Bearer ${refreshedToken}`;
      return apiClient(originalRequest);
    } catch (refreshError: unknown) {
      flushPendingQueue(refreshError, null);
      authHandlers.onAuthFailure();
      return Promise.reject(normalizeApiError(refreshError));
    } finally {
      isRefreshing = false;
    }
  },
);

export async function apiGet<TResponse>(
  url: string,
  config?: AxiosRequestConfig,
): Promise<TResponse> {
  const response = await apiClient.get<TResponse>(url, config);
  return response.data;
}

export async function apiPost<TResponse, TBody = unknown>(
  url: string,
  body?: TBody,
  config?: AxiosRequestConfig,
): Promise<TResponse> {
  const response = await apiClient.post<TResponse>(url, body, config);
  return response.data;
}

export async function apiPut<TResponse, TBody = unknown>(
  url: string,
  body?: TBody,
  config?: AxiosRequestConfig,
): Promise<TResponse> {
  const response = await apiClient.put<TResponse>(url, body, config);
  return response.data;
}

export async function apiPatch<TResponse, TBody = unknown>(
  url: string,
  body?: TBody,
  config?: AxiosRequestConfig,
): Promise<TResponse> {
  const response = await apiClient.patch<TResponse>(url, body, config);
  return response.data;
}

export async function apiDelete<TResponse>(
  url: string,
  config?: AxiosRequestConfig,
): Promise<TResponse> {
  const response = await apiClient.delete<TResponse>(url, config);
  return response.data;
}
