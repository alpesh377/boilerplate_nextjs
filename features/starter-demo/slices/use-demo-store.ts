"use client";

import { create } from "zustand";
import { devtools } from "zustand/middleware";

interface DemoState {
  submissionCount: number;
  lastSubmittedEmail: string | null;
}

interface DemoActions {
  recordSubmission: (email: string) => void;
  resetDemoStats: () => void;
}

export type DemoStore = DemoState & DemoActions;

const INITIAL_DEMO_STATE: DemoState = {
  submissionCount: 0,
  lastSubmittedEmail: null,
};

export const useDemoStore = create<DemoStore>()(
  devtools(
    (set) => ({
      ...INITIAL_DEMO_STATE,
      recordSubmission: (email) =>
        set(
          (state) => ({
            submissionCount: state.submissionCount + 1,
            lastSubmittedEmail: email,
          }),
          false,
          "demo/recordSubmission",
        ),
      resetDemoStats: () =>
        set(INITIAL_DEMO_STATE, false, "demo/resetDemoStats"),
    }),
    { name: "DemoStore" },
  ),
);
