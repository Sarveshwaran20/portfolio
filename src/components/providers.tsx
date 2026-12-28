"use client";

import { ThemeProvider } from "next-themes";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { PROFILE } from "@/data/portfolio";
import { copyText } from "@/lib/utils";
import { PortfolioUIContext, type PortfolioUIContextValue } from "@/components/ui-context";
import { Preloader } from "@/components/preloader";
import { CustomCursor } from "@/components/custom-cursor";
import { ScrollProgress } from "@/components/scroll-progress";
import { CommandPalette } from "@/components/command-palette";
import { ProjectModal } from "@/components/project-modal";
import { Toast, type ToastData } from "@/components/ui/toast";

const TOAST_DURATION = 2800;
const PROJECT_OPEN_DELAY = 150;

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      storageKey="sk-theme"
    >
      <PortfolioUIProvider>{children}</PortfolioUIProvider>
    </ThemeProvider>
  );
}

function PortfolioUIProvider({ children }: { children: ReactNode }) {
  const [commandOpen, setCommandOpenState] = useState(false);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastData | null>(null);
  const [introDone, setIntroDone] = useState(false);
  const toastTimer = useRef<number | null>(null);
  const toastId = useRef(0);
  const projectTimer = useRef<number | null>(null);
  const commandOpenRef = useRef(false);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
      if (projectTimer.current) window.clearTimeout(projectTimer.current);
    };
  }, []);

  // Failsafe: never leave the hero hidden if something interrupts the intro.
  useEffect(() => {
    const timer = window.setTimeout(() => setIntroDone(true), 3200);
    return () => window.clearTimeout(timer);
  }, []);

  const setCommandOpen = useCallback((open: boolean) => {
    commandOpenRef.current = open;
    setCommandOpenState(open);
  }, []);

  const showToast = useCallback((message: string) => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastId.current += 1;
    setToast({ id: toastId.current, message });
    toastTimer.current = window.setTimeout(() => {
      setToast(null);
    }, TOAST_DURATION);
  }, []);

  const openCommand = useCallback(() => {
    commandOpenRef.current = true;
    setCommandOpenState(true);
  }, []);

  const openProject = useCallback((id: string) => {
    // Close the palette first and let its exit animation finish so two
    // modal dialogs are never mounted at once.
    if (projectTimer.current) window.clearTimeout(projectTimer.current);
    if (commandOpenRef.current) {
      commandOpenRef.current = false;
      setCommandOpenState(false);
      projectTimer.current = window.setTimeout(() => {
        setActiveProjectId(id);
      }, PROJECT_OPEN_DELAY);
    } else {
      setActiveProjectId(id);
    }
  }, []);

  const closeProject = useCallback(() => {
    if (projectTimer.current) window.clearTimeout(projectTimer.current);
    setActiveProjectId(null);
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await copyText(PROFILE.email);
      showToast("Email copied to clipboard");
    } catch {
      showToast(`Could not copy — email is ${PROFILE.email}`);
    }
  }, [showToast]);

  const completeIntro = useCallback(() => {
    setIntroDone(true);
  }, []);

  const value = useMemo<PortfolioUIContextValue>(
    () => ({
      openProject,
      closeProject,
      openCommand,
      setCommandOpen,
      showToast,
      copyEmail,
      introDone,
      completeIntro,
      overlayOpen: commandOpen || activeProjectId !== null,
    }),
    [
      openProject,
      closeProject,
      openCommand,
      setCommandOpen,
      showToast,
      copyEmail,
      introDone,
      completeIntro,
      commandOpen,
      activeProjectId,
    ],
  );

  return (
    <PortfolioUIContext.Provider value={value}>
      <div className="grain" aria-hidden="true" />
      <ScrollProgress />
      <CustomCursor />
      <Preloader />
      {children}
      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
      <ProjectModal
        projectId={activeProjectId}
        onClose={closeProject}
        onNavigate={setActiveProjectId}
      />
      <Toast toast={toast} />
    </PortfolioUIContext.Provider>
  );
}
