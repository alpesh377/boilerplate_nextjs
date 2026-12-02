"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { RefreshCw, RotateCcw } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { DataStateBoundary } from "@/components/common/data-state-boundary";
import { FormCheckboxField } from "@/components/forms/form-checkbox-field";
import { FormInputField } from "@/components/forms/form-input-field";
import { FormSelectField } from "@/components/forms/form-select-field";
import { FormTextareaField } from "@/components/forms/form-textarea-field";
import { SubmitButton } from "@/components/forms/submit-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import {
  DEMO_ROLE_OPTIONS,
  demoFormSchema,
  type DemoFormInput,
  type DemoFormValues,
} from "@/features/starter-demo/schemas/demo-form.schema";
import {
  useCreateDemoItemMutation,
  useDemoItemsQuery,
} from "@/features/starter-demo/hooks/use-demo-query";
import { useDemoStore } from "@/features/starter-demo/slices/use-demo-store";
import { useAppStore } from "@/hooks/use-app-store";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/utils/cn";
import { formatDate } from "@/utils/formatters";

const DESIGN_TOKEN_SWATCHES = [
  { name: "Primary", className: "bg-primary text-primary-foreground" },
  { name: "Secondary", className: "bg-secondary text-secondary-foreground" },
  { name: "Muted", className: "bg-muted text-muted-foreground" },
  { name: "Destructive", className: "bg-destructive text-white" },
  { name: "Success", className: "bg-success text-success-foreground" },
  { name: "Warning", className: "bg-warning text-warning-foreground" },
  { name: "Info", className: "bg-info text-info-foreground" },
] as const;

const STAGGER_DELAYS_SEC = [0, 0.055, 0.095, 0.125, 0.145] as const;
const LIST_ITEM_EASE = [0.23, 1, 0.32, 1] as const;

function getStaggerDelay(index: number): number {
  return (
    STAGGER_DELAYS_SEC[Math.min(index, STAGGER_DELAYS_SEC.length - 1)] ?? 0.145
  );
}

export function StarterShowcase() {
  const isMounted = useMounted();
  const prefersReducedMotion = useReducedMotion();
  const [isResetDialogOpen, setIsResetDialogOpen] = React.useState(false);

  const isCompactMode = useAppStore((state) => state.isCompactMode);
  const activeProjectName = useAppStore((state) => state.activeProjectName);
  const setCompactMode = useAppStore((state) => state.setCompactMode);
  const resetPreferences = useAppStore((state) => state.resetPreferences);

  const submissionCount = useDemoStore((state) => state.submissionCount);
  const lastSubmittedEmail = useDemoStore((state) => state.lastSubmittedEmail);
  const recordSubmission = useDemoStore((state) => state.recordSubmission);
  const resetDemoStats = useDemoStore((state) => state.resetDemoStats);

  const demoQuery = useDemoItemsQuery();
  const createMutation = useCreateDemoItemMutation();

  const form = useForm<DemoFormInput, undefined, DemoFormValues>({
    resolver: zodResolver(demoFormSchema),
    mode: "onBlur",
    defaultValues: {
      fullName: "",
      email: "",
      role: "fullstack",
      notes: "",
      termsAccepted: false,
    },
  });

  async function handleFormSubmit(values: DemoFormValues) {
    await createMutation.mutateAsync({
      fullName: values.fullName,
      email: values.email,
      role: values.role,
      notes: values.notes,
    });
    recordSubmission(values.email);
    form.reset({
      fullName: "",
      email: "",
      role: values.role,
      notes: "",
      termsAccepted: false,
    });
  }

  function handleResetAllState() {
    resetPreferences();
    resetDemoStats();
    setIsResetDialogOpen(false);
    toast.info("Client preferences and demo counters were reset.");
  }

  return (
    <div
      className={cn(
        "grid gap-6 lg:grid-cols-12",
        isMounted && isCompactMode && "gap-4",
      )}
    >
      <section aria-labelledby="demo-form-heading" className="lg:col-span-7">
        <Card>
          <CardHeader>
            <CardTitle id="demo-form-heading">
              React Hook Form + Zod + Axios + TanStack Query
            </CardTitle>
            <CardDescription>
              Accessible field wrappers validate on blur and submit via Axios to{" "}
              <code className="rounded bg-muted px-1 py-0.5 text-xs">
                /api/demo
              </code>
              , then invalidate the TanStack Query cache.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              noValidate
              aria-labelledby="demo-form-heading"
              onSubmit={(event) => {
                void form.handleSubmit(handleFormSubmit)(event);
              }}
              className="space-y-5"
            >
              <FieldGroup>
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormInputField
                    control={form.control}
                    name="fullName"
                    label="Full name"
                    placeholder="Grace Hopper"
                    autoComplete="name"
                    required
                  />
                  <FormInputField
                    control={form.control}
                    name="email"
                    type="email"
                    label="Work email"
                    placeholder="grace@example.com"
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    required
                  />
                </div>

                <FormSelectField
                  control={form.control}
                  name="role"
                  label="Primary role"
                  options={DEMO_ROLE_OPTIONS}
                  required
                />

                <FormTextareaField
                  control={form.control}
                  name="notes"
                  label="Project notes"
                  description="Optional implementation notes (up to 500 characters)."
                  placeholder="Describe your starter configuration..."
                  rows={3}
                />

                <FormCheckboxField
                  control={form.control}
                  name="termsAccepted"
                  label="Verify boilerplate readiness"
                  description="Confirms Zod schema validation works before calling the API."
                  required
                />
              </FieldGroup>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => form.reset()}
                  disabled={createMutation.isPending}
                >
                  Clear form
                </Button>
                <SubmitButton
                  isSubmitting={createMutation.isPending}
                  loadingText="Saving..."
                >
                  Save via Axios
                </SubmitButton>
              </div>
            </form>
          </CardContent>
        </Card>
      </section>

      <div className="flex flex-col gap-6 lg:col-span-5">
        <section aria-labelledby="zustand-state-heading">
          <Card>
            <CardHeader>
              <CardTitle id="zustand-state-heading">
                Zustand Client State &amp; Tokens
              </CardTitle>
              <CardDescription>
                Persisted app preferences paired with semantic CSS theme tokens.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between gap-4 rounded-lg border border-border p-3">
                <div className="space-y-0.5">
                  <label
                    htmlFor="compact-mode-switch"
                    className="text-sm font-medium text-foreground"
                  >
                    Compact grid spacing
                  </label>
                  <p className="text-xs text-muted-foreground">
                    Persisted in{" "}
                    <code className="rounded bg-muted px-1 py-0.5">
                      localStorage
                    </code>{" "}
                    via Zustand.
                  </p>
                </div>
                <Switch
                  id="compact-mode-switch"
                  checked={isMounted ? isCompactMode : false}
                  onCheckedChange={setCompactMode}
                />
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg border border-border bg-muted/30 p-3">
                  <p className="text-xs text-muted-foreground">Workspace</p>
                  <p className="mt-1 truncate font-medium text-foreground">
                    {isMounted ? activeProjectName : "Next.js Starter"}
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-muted/30 p-3">
                  <p className="text-xs text-muted-foreground">
                    Session submits
                  </p>
                  <p className="mt-1 font-medium text-foreground">
                    {submissionCount}
                    {lastSubmittedEmail ? ` (${lastSubmittedEmail})` : ""}
                  </p>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  CSS Theme Tokens
                </p>
                <div className="flex flex-wrap gap-2">
                  {DESIGN_TOKEN_SWATCHES.map((swatch) => (
                    <span
                      key={swatch.name}
                      className={cn(
                        "inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium",
                        swatch.className,
                      )}
                    >
                      {swatch.name}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
            <CardFooter className="justify-between border-t border-border pt-4">
              <span className="text-xs text-muted-foreground">
                Uses ConfirmDialog modal
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsResetDialogOpen(true)}
              >
                <RotateCcw aria-hidden="true" className="size-3.5" />
                <span>Reset state</span>
              </Button>
            </CardFooter>
          </Card>
        </section>

        <section aria-labelledby="query-records-heading">
          <Card>
            <CardHeader className="flex flex-row items-start justify-between gap-3">
              <div className="space-y-1">
                <CardTitle id="query-records-heading">
                  TanStack Query Records
                </CardTitle>
                <CardDescription>
                  Managed with{" "}
                  <code className="rounded bg-muted px-1 py-0.5 text-xs">
                    DataStateBoundary
                  </code>
                  .
                </CardDescription>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Refresh records"
                onClick={() => {
                  void demoQuery.refetch();
                }}
              >
                <RefreshCw
                  aria-hidden="true"
                  className={cn(
                    "size-4",
                    demoQuery.isFetching && "animate-spin",
                  )}
                />
              </Button>
            </CardHeader>
            <CardContent>
              <DataStateBoundary
                isLoading={demoQuery.isLoading}
                isError={demoQuery.isError}
                error={demoQuery.error}
                isEmpty={(demoQuery.data?.length ?? 0) === 0}
                emptyTitle="No submissions yet"
                emptyDescription="Submit the form on the left to test Axios + TanStack Query."
                onRetry={() => {
                  void demoQuery.refetch();
                }}
              >
                <ul className="space-y-3">
                  <AnimatePresence initial={false} mode="popLayout">
                    {demoQuery.data?.map((item, index) => (
                      <motion.li
                        key={item.id}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: 6 }
                        }
                        animate={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 1, y: 0 }
                        }
                        exit={{ opacity: 0 }}
                        transition={{
                          duration: 0.2,
                          delay: prefersReducedMotion
                            ? 0
                            : getStaggerDelay(index),
                          ease: LIST_ITEM_EASE,
                        }}
                        className="rounded-lg border border-border p-3 text-sm"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-medium text-foreground">
                            {item.fullName}
                          </span>
                          <Badge variant="outline">{item.role}</Badge>
                        </div>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {item.email} &middot; {formatDate(item.createdAt)}
                        </p>
                        {item.notes && (
                          <p className="mt-2 text-xs text-foreground/80">
                            {item.notes}
                          </p>
                        )}
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </DataStateBoundary>
            </CardContent>
          </Card>
        </section>
      </div>

      <ConfirmDialog
        open={isResetDialogOpen}
        onOpenChange={setIsResetDialogOpen}
        title="Reset client state?"
        description="This restores Zustand app preferences and clears the session submission counter."
        confirmLabel="Reset state"
        variant="destructive"
        onConfirm={handleResetAllState}
      />
    </div>
  );
}
