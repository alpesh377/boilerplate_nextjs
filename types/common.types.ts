export type Nullable<T> = T | null;

export type Optional<T> = T | undefined;

export interface SelectOption<TValue extends string = string> {
  label: string;
  value: TValue;
  disabled?: boolean;
}

export type AsyncStatus = "idle" | "loading" | "success" | "error";

export type ThemePreference = "light" | "dark" | "system";
