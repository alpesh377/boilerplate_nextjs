import { isAxiosError } from "axios";
import { ZodError } from "zod";
import type { ApiError } from "@/types/api.types";

interface ErrorPayloadShape {
  message?: unknown;
  code?: unknown;
  details?: unknown;
  errors?: unknown;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function toStringArrayRecord(
  value: unknown,
): Record<string, string[]> | undefined {
  if (!isRecord(value)) {
    return undefined;
  }

  const normalized: Record<string, string[]> = {};
  for (const [key, entry] of Object.entries(value)) {
    if (Array.isArray(entry)) {
      const messages = entry.filter(
        (item): item is string => typeof item === "string",
      );
      if (messages.length > 0) {
        normalized[key] = messages;
      }
    } else if (typeof entry === "string") {
      normalized[key] = [entry];
    }
  }

  return Object.keys(normalized).length > 0 ? normalized : undefined;
}

export function isApiError(error: unknown): error is ApiError {
  return (
    isRecord(error) &&
    typeof error.statusCode === "number" &&
    typeof error.message === "string"
  );
}

export function normalizeApiError(error: unknown): ApiError {
  if (isApiError(error)) {
    return error;
  }

  if (error instanceof ZodError) {
    return {
      statusCode: 400,
      code: "VALIDATION_ERROR",
      message: error.issues[0]?.message ?? "Validation failed.",
      details: toStringArrayRecord(error.flatten().fieldErrors),
      timestamp: new Date().toISOString(),
    };
  }

  if (isAxiosError(error)) {
    const statusCode = error.response?.status ?? 500;
    const rawData = error.response?.data;
    const payload: ErrorPayloadShape = isRecord(rawData) ? rawData : {};

    const payloadMessage =
      typeof payload.message === "string" && payload.message.trim().length > 0
        ? payload.message
        : error.message || "An unexpected network error occurred.";

    const payloadCode =
      typeof payload.code === "string" ? payload.code : error.code;

    const details =
      toStringArrayRecord(payload.details) ??
      toStringArrayRecord(payload.errors);

    return {
      statusCode,
      message: payloadMessage,
      code: payloadCode,
      details,
      timestamp: new Date().toISOString(),
    };
  }

  if (error instanceof Error) {
    return {
      statusCode: 500,
      message: error.message || "An unexpected error occurred.",
      timestamp: new Date().toISOString(),
    };
  }

  return {
    statusCode: 500,
    message: "An unknown error occurred.",
    timestamp: new Date().toISOString(),
  };
}

export function getErrorMessage(error: unknown): string {
  return normalizeApiError(error).message;
}
