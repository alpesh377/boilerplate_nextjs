"use client";

import { create } from "zustand";
import { createJSONStorage, devtools, persist } from "zustand/middleware";

export interface AppPreferencesState {
  isSidebarOpen: boolean;
  isCompactMode: boolean;
  activeProjectName: string;
}

export interface AppPreferencesActions {
  setSidebarOpen: (isOpen: boolean) => void;
  toggleSidebar: () => void;
  setCompactMode: (isCompact: boolean) => void;
  setActiveProjectName: (name: string) => void;
  resetPreferences: () => void;
}

export type AppStore = AppPreferencesState & AppPreferencesActions;

const INITIAL_PREFERENCES: AppPreferencesState = {
  isSidebarOpen: true,
  isCompactMode: false,
  activeProjectName: "Next.js Starter",
};

export const useAppStore = create<AppStore>()(
  devtools(
    persist(
      (set) => ({
        ...INITIAL_PREFERENCES,
        setSidebarOpen: (isOpen) =>
          set({ isSidebarOpen: isOpen }, false, "app/setSidebarOpen"),
        toggleSidebar: () =>
          set(
            (state) => ({ isSidebarOpen: !state.isSidebarOpen }),
            false,
            "app/toggleSidebar",
          ),
        setCompactMode: (isCompact) =>
          set({ isCompactMode: isCompact }, false, "app/setCompactMode"),
        setActiveProjectName: (name) =>
          set({ activeProjectName: name }, false, "app/setActiveProjectName"),
        resetPreferences: () =>
          set(INITIAL_PREFERENCES, false, "app/resetPreferences"),
      }),
      {
        name: "app-preferences-storage",
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({
          isSidebarOpen: state.isSidebarOpen,
          isCompactMode: state.isCompactMode,
          activeProjectName: state.activeProjectName,
        }),
      },
    ),
    { name: "AppStore" },
  ),
);
