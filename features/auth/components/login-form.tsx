"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FormCheckboxField } from "@/components/forms/form-checkbox-field";
import { FormInputField } from "@/components/forms/form-input-field";
import { FormPasswordField } from "@/components/forms/form-password-field";
import { SubmitButton } from "@/components/forms/submit-button";
import { FieldGroup } from "@/components/ui/field";
import { AuthCard } from "@/features/auth/components/auth-card";
import { AUTH_CONFIG } from "@/features/auth/config/auth-config";
import { useLoginMutation } from "@/features/auth/hooks/use-auth-queries";
import {
  loginSchema,
  type LoginFormInput,
  type LoginFormValues,
} from "@/features/auth/schemas/auth.schemas";

export function LoginForm() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? undefined;
  const loginMutation = useLoginMutation(callbackUrl);

  const form = useForm<LoginFormInput, undefined, LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  async function handleSubmit(values: LoginFormValues) {
    await loginMutation.mutateAsync(values);
  }

  return (
    <AuthCard
      title="Sign in"
      description="Enter your credentials to access your account."
      footer={
        <p>
          Don&apos;t have an account?{" "}
          <Link
            href={AUTH_CONFIG.registerPath}
            className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
          >
            Create one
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
            placeholder="Enter your password"
            autoComplete="current-password"
            required
          />

          <div className="flex items-center justify-between gap-4">
            <FormCheckboxField
              control={form.control}
              name="rememberMe"
              label="Keep me signed in"
            />
            <Link
              href={AUTH_CONFIG.forgotPasswordPath}
              className="shrink-0 text-xs font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              Forgot password?
            </Link>
          </div>
        </FieldGroup>

        <SubmitButton
          isSubmitting={loginMutation.isPending}
          loadingText="Signing in..."
          className="w-full"
        >
          Sign in
        </SubmitButton>
      </form>
    </AuthCard>
  );
}
