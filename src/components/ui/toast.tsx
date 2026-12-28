"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";

export type ToastData = {
  id: number;
  message: string;
};

export function Toast({ toast }: { toast: ToastData | null }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[300] flex justify-center px-4"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex max-w-full items-center gap-2.5 rounded-full border border-line-strong bg-fg px-5 py-2.5 text-center text-sm font-medium text-bg shadow-2xl"
          >
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink">
              <Check className="size-3" strokeWidth={3} />
            </span>
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
