"use client";

import { createContext, useContext } from "react";

export type PortfolioUIContextValue = {
  openProject: (id: string) => void;
  closeProject: () => void;
  openCommand: () => void;
  setCommandOpen: (open: boolean) => void;
  showToast: (message: string) => void;
  copyEmail: () => Promise<void>;
  introDone: boolean;
  completeIntro: () => void;
  /** True while a modal overlay (command palette or case study) is open. */
  overlayOpen: boolean;
};

export const PortfolioUIContext =
  createContext<PortfolioUIContextValue | null>(null);

export function usePortfolioUI() {
  const context = useContext(PortfolioUIContext);
  if (!context) {
    throw new Error("usePortfolioUI must be used inside Providers");
  }
  return context;
}
