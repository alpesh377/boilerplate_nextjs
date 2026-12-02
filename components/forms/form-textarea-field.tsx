"use client";

import * as React from "react";
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import { AlertCircle } from "lucide-react";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/utils/cn";

export interface FormTextareaFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> extends Omit<
    React.ComponentProps<typeof Textarea>,
    "name" | "value" | "onChange" | "onBlur" | "ref"
  > {
  control: Control<TFieldValues>;
  name: TName;
  label: string;
  description?: string;
  wrapperClassName?: string;
}

export function FormTextareaField<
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
  ...textareaProps
}: FormTextareaFieldProps<TFieldValues, TName>) {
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
            <Textarea
              {...textareaProps}
              {...field}
              id={fieldId}
              required={required}
              value={field.value ?? ""}
              aria-invalid={fieldState.invalid}
              aria-describedby={describedBy || undefined}
              className={cn(className)}
            />
            {fieldState.error && (
              <FieldError id={errorId} className="flex items-center gap-1.5">
                <AlertCircle aria-hidden="true" className="size-3.5 shrink-0" />
                <span>{fieldState.error.message}</span>
              </FieldError>
            )}
          </Field>
        );
      }}
    />
  );
}
