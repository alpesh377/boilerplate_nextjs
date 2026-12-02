import { z } from "zod";

const apiUrlSchema = z
  .string()
  .trim()
  .refine(
    (value) =>
      value.startsWith("/") || z.string().url().safeParse(value).success,
    "NEXT_PUBLIC_API_URL must be an absolute URL or a relative path starting with '/'.",
  );

const clientEnvSchema = z.object({
  NEXT_PUBLIC_APP_NAME: z.string().min(1).default("Next.js Boilerplate"),
  NEXT_PUBLIC_API_URL: apiUrlSchema.default("/api"),
  NEXT_PUBLIC_API_TIMEOUT_MS: z.coerce.number().int().positive().default(15000),
});

function parseClientEnv() {
  const parsed = clientEnvSchema.safeParse({
    NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_API_TIMEOUT_MS: process.env.NEXT_PUBLIC_API_TIMEOUT_MS,
  });

  if (!parsed.success) {
    console.error(
      "Invalid client environment variables:",
      parsed.error.flatten().fieldErrors,
    );
    throw new Error("Invalid client environment configuration.");
  }

  return parsed.data;
}

export const ENV = parseClientEnv();
