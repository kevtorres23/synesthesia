import { create } from "zustand";

export type ToastOptions = {
  title: string;
  message?: string;
  /** Optional button on the toast, e.g. "View cart". Tapping it also hides the toast. */
  actionLabel?: string;
  onAction?: () => void;
  /** How long the toast stays on screen. */
  durationMs?: number;
};

type ToastState = {
  /** The toast on screen, or null when there is none. */
  toast: (ToastOptions & { id: number }) | null;
  showToast: (options: ToastOptions) => void;
  hideToast: () => void;
};

const DEFAULT_DURATION_MS = 2500;

// The auto-hide timer lives outside the store: it's not something the UI
// renders, so it doesn't belong in state. There's only one toast at a time,
// so one timer is enough.
let hideTimer: ReturnType<typeof setTimeout> | null = null;

function clearHideTimer() {
  if (hideTimer) clearTimeout(hideTimer);
  hideTimer = null;
}

// Global toast, rendered once by <Toaster /> in the root layout.
// In a component: const showToast = useToast((state) => state.showToast);
// Outside React (e.g. after an API call): useToast.getState().showToast({ ... });
export const useToast = create<ToastState>()((set) => ({
  toast: null,
  showToast: (options) => {
    // A new toast replaces the current one and restarts the countdown, so the
    // previous toast's timer can't hide the new one early.
    clearHideTimer();
    set((state) => ({
      // A new id on every call re-mounts <Toast>, which replays its animation.
      toast: { ...options, id: (state.toast?.id ?? 0) + 1 },
    }));
    hideTimer = setTimeout(() => {
      hideTimer = null;
      set({ toast: null });
    }, options.durationMs ?? DEFAULT_DURATION_MS);
  },
  hideToast: () => {
    clearHideTimer();
    set({ toast: null });
  },
}));
