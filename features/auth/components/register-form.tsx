"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FormInputField } from "@/components/forms/form-input-field";
import { FormPasswordField } from "@/components/forms/form-password-field";
import { SubmitButton } from "@/components/forms/submit-button";
import { FieldGroup } from "@/components/ui/field";
import { AuthCard } from "@/features/auth/components/auth-card";
import { AUTH_CONFIG } from "@/features/auth/config/auth-config";
import { useRegisterMutation } from "@/features/auth/hooks/use-auth-queries";
import {
  registerSchema,
  type RegisterFormInput,
  type RegisterFormValues,
} from "@/features/auth/schemas/auth.schemas";

export function RegisterForm() {
  const registerMutation = useRegisterMutation();

  const form = useForm<RegisterFormInput, undefined, RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function handleSubmit(values: RegisterFormValues) {
    await registerMutation.mutateAsync({
      name: values.name,
      email: values.email,
      password: values.password,
    });
  }

  return (
    <AuthCard
      title="Create an account"
      description="Fill in your details to get started."
      footer={
        <p>
          Already have an account?{" "}
          <Link
            href={AUTH_CONFIG.loginPath}
            className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
          >
            Sign in
          </Link>
        </p>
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
            name="name"
            label="Full name"
            placeholder="Ada Lovelace"
            autoComplete="name"
            required
          />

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

          <FormPasswordField
            control={form.control}
            name="password"
            label="Password"
            description="At least 8 characters with uppercase, lowercase, number, and symbol."
            placeholder="Create a strong password"
            autoComplete="new-password"
            required
          />

          <FormPasswordField
            control={form.control}
            name="confirmPassword"
            label="Confirm password"
            placeholder="Re-enter your password"
            autoComplete="new-password"
            required
          />
        </FieldGroup>

        <SubmitButton
          isSubmitting={registerMutation.isPending}
          loadingText="Creating account..."
          className="w-full"
        >
          Create account
        </SubmitButton>
      </form>
    </AuthCard>
  );
}
