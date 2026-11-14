import { useCallback, useEffect, useRef, useState } from "react";

export interface ToastState {
  message: string;
  variant: "success" | "error";
}

const TOAST_DURATION_MS = 2500;

export function useToastMessage() {
  const [toast, setToast] = useState<ToastState | null>(null);
  const timerRef = useRef<number | undefined>(undefined);

  const showToast = useCallback(
    (message: string, variant: ToastState["variant"] = "success") => {
      // A new toast replaces the old one and restarts the timer.
      window.clearTimeout(timerRef.current);
      setToast({ message, variant });
      timerRef.current = window.setTimeout(
        () => setToast(null),
        TOAST_DURATION_MS,
      );
    },
    [],
  );

  // Stop the timer if the component disappears before it fires.
  useEffect(() => {
    return () => window.clearTimeout(timerRef.current);
  }, []);

  return { toast, showToast };
}
