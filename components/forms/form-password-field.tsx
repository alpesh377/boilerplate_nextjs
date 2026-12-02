"use client";

import * as React from "react";
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import { AnimatedFieldError } from "@/components/forms/animated-field-error";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/utils/cn";

export interface FormPasswordFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> extends Omit<
    React.ComponentProps<typeof Input>,
    "name" | "type" | "value" | "onChange" | "onBlur" | "ref"
  > {
  control: Control<TFieldValues>;
  name: TName;
  label: string;
  description?: string;
  wrapperClassName?: string;
}

export function FormPasswordField<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  description,
  required,
  id,
  className,
  wrapperClassName,
  autoComplete = "current-password",
  ...inputProps
}: FormPasswordFieldProps<TFieldValues, TName>) {
  const [isVisible, setIsVisible] = React.useState(false);
  const generatedId = React.useId();
  const fieldId = id ?? `${String(name)}-${generatedId}`;
  const descriptionId = `${fieldId}-description`;
  const errorId = `${fieldId}-error`;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const describedBy = [
          description ? descriptionId : null,
          fieldState.error ? errorId : null,
        ]
          .filter(Boolean)
          .join(" ");

        return (
          <Field
            data-invalid={fieldState.invalid}
            className={cn(wrapperClassName)}
          >
            <FieldLabel htmlFor={fieldId}>
              <span>{label}</span>
              {required && (
                <span aria-hidden="true" className="text-destructive">
                  *
                </span>
              )}
            </FieldLabel>
            {description && (
              <FieldDescription id={descriptionId}>
                {description}
              </FieldDescription>
            )}
            <div className="relative">
              <Input
                {...inputProps}
                {...field}
                id={fieldId}
                type={isVisible ? "text" : "password"}
                autoComplete={autoComplete}
                required={required}
                value={field.value ?? ""}
                aria-invalid={fieldState.invalid}
                aria-describedby={describedBy || undefined}
                className={cn("pr-10", className)}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-pressed={isVisible}
                aria-label={isVisible ? "Hide password" : "Show password"}
                onClick={() => setIsVisible((prev) => !prev)}
                className="absolute top-1/2 right-1 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {isVisible ? (
                  <EyeOff aria-hidden="true" className="size-4" />
                ) : (
                  <Eye aria-hidden="true" className="size-4" />
                )}
              </Button>
            </div>
            <AnimatedFieldError
              id={errorId}
              message={fieldState.error?.message}
            />
          </Field>
        );
      }}
    />
  );
}
