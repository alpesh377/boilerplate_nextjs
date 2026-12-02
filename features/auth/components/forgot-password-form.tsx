"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FormInputField } from "@/components/forms/form-input-field";
import { SubmitButton } from "@/components/forms/submit-button";
import { FieldGroup } from "@/components/ui/field";
import { AuthCard } from "@/features/auth/components/auth-card";
import { AUTH_CONFIG } from "@/features/auth/config/auth-config";
import { useForgotPasswordMutation } from "@/features/auth/hooks/use-auth-queries";
import {
  forgotPasswordSchema,
  type ForgotPasswordFormValues,
} from "@/features/auth/schemas/auth.schemas";

export function ForgotPasswordForm() {
  const forgotPasswordMutation = useForgotPasswordMutation();

  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onBlur",
    defaultValues: {
      email: "",
    },
  });

  async function handleSubmit(values: ForgotPasswordFormValues) {
    await forgotPasswordMutation.mutateAsync(values);
    form.reset();
  }

  return (
    <AuthCard
      title="Reset your password"
      description="Enter your account email and we will send password reset instructions."
      footer={
        <Link
          href={AUTH_CONFIG.loginPath}
          className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
        >
          Back to sign in
        </Link>
      }
    >
      <form
        noValidate
        onSubmit={(event) => {
          void form.handleSubmit(handleSubmit)(event);
        }}
        className="space-y-4"
      >
        <FieldGroup>
          <FormInputField
            control={form.control}
            name="email"
            type="email"
            label="Email address"
            placeholder="you@example.com"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            required
          />
        </FieldGroup>

        <SubmitButton
          isSubmitting={forgotPasswordMutation.isPending}
          loadingText="Sending instructions..."
          className="w-full"
        >
          Send reset instructions
        </SubmitButton>
      </form>
    </AuthCard>
  );
}
