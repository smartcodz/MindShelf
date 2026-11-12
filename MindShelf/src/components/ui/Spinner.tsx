import { LoaderCircle } from "lucide-react";

interface SpinnerProps {
  className?: string;
}

// A small turning circle. It is decorative, so screen readers skip it.
// The text next to it ("Loading books...") tells them what is happening.
export function Spinner({ className = "h-5 w-5" }: SpinnerProps) {
  return (
    <LoaderCircle
      className={`animate-spin motion-reduce:animate-none ${className}`}
      aria-hidden="true"
    />
  );
}
