import { useEffect, useState } from "react";

// Returns `value` only after it has stayed the same for `delay` milliseconds.
// <T> means "any type": it works for text, numbers, and so on.
export function useDebounce<T>(value: T, delay: number = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Start a timer. If `value` changes before it ends, the cleanup below
    // cancels it and a new timer starts.
    const timerId = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timerId);
  }, [value, delay]);

  return debouncedValue;
}
