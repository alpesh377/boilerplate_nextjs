import { z } from "zod";
import type { SelectOption } from "@/types/common.types";
import { emailSchema, requiredStringSchema } from "@/utils/validation-schemas";

export const DEMO_ROLE_OPTIONS: readonly SelectOption<
  "frontend" | "backend" | "fullstack" | "designer"
>[] = [
  { label: "Frontend Engineer", value: "frontend" },
  { label: "Backend Engineer", value: "backend" },
  { label: "Fullstack Engineer", value: "fullstack" },
  { label: "Product Designer", value: "designer" },
] as const;

export const demoFormSchema = z.object({
  fullName: requiredStringSchema("Full name", 2).max(
    80,
    "Full name must be 80 characters or fewer.",
  ),
  email: emailSchema,
  role: z.enum(["frontend", "backend", "fullstack", "designer"], {
    message: "Please select a role.",
  }),
  notes: z
    .string()
    .trim()
    .max(500, "Notes must be 500 characters or fewer.")
    .optional()
    .default(""),
  termsAccepted: z.boolean().refine((value) => value === true, {
    message: "You must accept the boilerplate checklist before submitting.",
  }),
});

export type DemoFormInput = z.input<typeof demoFormSchema>;
export type DemoFormValues = z.output<typeof demoFormSchema>;
