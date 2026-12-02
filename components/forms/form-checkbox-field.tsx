"use client";

import * as React from "react";
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import { AlertCircle } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { cn } from "@/utils/cn";

export interface FormCheckboxFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> {
  control: Control<TFieldValues>;
  name: TName;
  label: string;
  description?: string;
  required?: boolean;
  disabled?: boolean;
  wrapperClassName?: string;
}

export function FormCheckboxField<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  description,
  required,
  disabled,
  wrapperClassName,
}: FormCheckboxFieldProps<TFieldValues, TName>) {
  const generatedId = React.useId();
  const fieldId = `${String(name)}-${generatedId}`;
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
          <div className={cn("flex flex-col gap-1.5", wrapperClassName)}>
            <Field orientation="horizontal" data-invalid={fieldState.invalid}>
              <Checkbox
                id={fieldId}
                checked={Boolean(field.value)}
                onCheckedChange={(checked) => field.onChange(checked === true)}
                onBlur={field.onBlur}
                disabled={disabled}
                required={required}
                aria-invalid={fieldState.invalid}
                aria-describedby={describedBy || undefined}
              />
              <FieldContent>
                <FieldLabel htmlFor={fieldId} className="cursor-pointer">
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
              </FieldContent>
            </Field>
            {fieldState.error && (
              <FieldError id={errorId} className="flex items-center gap-1.5">
                <AlertCircle aria-hidden="true" className="size-3.5 shrink-0" />
                <span>{fieldState.error.message}</span>
              </FieldError>
            )}
          </div>
        );
      }}
    />
  );
}
