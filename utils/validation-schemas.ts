import { z } from "zod";

export const requiredStringSchema = (label: string, minLength = 1) =>
  z
    .string()
    .trim()
    .min(minLength, `${label} must be at least ${minLength} character(s).`);

export const emailSchema = z
  .string()
  .trim()
  .min(1, "Email address is required.")
  .email("Enter an email address in the format you@example.com.");

export const strongPasswordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters.")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter.")
  .regex(/[a-z]/, "Password must contain at least one lowercase letter.")
  .regex(/[0-9]/, "Password must contain at least one number.")
  .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character.");

export const optionalUrlSchema = z
  .string()
  .trim()
  .refine(
    (val) => val === "" || /^https?:\/\/.+/.test(val),
    "Enter a valid URL starting with http:// or https://.",
  );

export const paginationParamsSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  sortBy: z.string().trim().optional(),
  sortOrder: z.enum(["asc", "desc"]).optional(),
});
