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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { SelectOption } from "@/types/common.types";
import { cn } from "@/utils/cn";

export interface FormSelectFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> {
  control: Control<TFieldValues>;
  name: TName;
  label: string;
  options: readonly SelectOption[];
  placeholder?: string;
  description?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  wrapperClassName?: string;
}

export function FormSelectField<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  options,
  placeholder = "Select an option",
  description,
  required,
  disabled,
  className,
  wrapperClassName,
}: FormSelectFieldProps<TFieldValues, TName>) {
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
            <Select
              value={typeof field.value === "string" ? field.value : ""}
              onValueChange={field.onChange}
              disabled={disabled}
            >
              <SelectTrigger
                id={fieldId}
                aria-invalid={fieldState.invalid}
                aria-describedby={describedBy || undefined}
                className={cn("w-full", className)}
              >
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
              <SelectContent>
                {options.map((option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                    disabled={option.disabled}
                  >
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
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
