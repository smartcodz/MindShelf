import { Loader2 } from "lucide-react";

interface AuthSubmitButtonProps {
  isLoading: boolean;
  idleLabel: string;
  loadingLabel: string;
}

// The full-width submit button for the login and register forms.
export function AuthSubmitButton({
  isLoading,
  idleLabel,
  loadingLabel,
}: AuthSubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={isLoading}
      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-5 font-semibold text-white transition-colors duration-200 hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-brand-300"
    >
      {isLoading && (
        <Loader2
          className="h-4 w-4 motion-safe:animate-spin"
          aria-hidden="true"
        />
      )}
      {isLoading ? loadingLabel : idleLabel}
    </button>
  );
}
