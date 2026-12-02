"use client";

import * as React from "react";
import { Check, Laptop, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useMounted } from "@/hooks/use-mounted";

export function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const isMounted = useMounted();

  const currentIcon = !isMounted ? (
    <Sun aria-hidden="true" className="size-4" />
  ) : resolvedTheme === "dark" ? (
    <Moon aria-hidden="true" className="size-4" />
  ) : (
    <Sun aria-hidden="true" className="size-4" />
  );

  const systemLabel =
    isMounted && resolvedTheme
      ? `System (${resolvedTheme === "dark" ? "Dark" : "Light"})`
      : "System";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Toggle color theme"
        >
          {currentIcon}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-44">
        <DropdownMenuItem onClick={() => setTheme("light")}>
          <Sun aria-hidden="true" className="size-4" />
          <span>Light</span>
          {theme === "light" && (
            <Check aria-hidden="true" className="ml-auto size-4" />
          )}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          <Moon aria-hidden="true" className="size-4" />
          <span>Dark</span>
          {theme === "dark" && (
            <Check aria-hidden="true" className="ml-auto size-4" />
          )}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>
          <Laptop aria-hidden="true" className="size-4" />
          <span>{systemLabel}</span>
          {theme === "system" && (
            <Check aria-hidden="true" className="ml-auto size-4" />
          )}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
