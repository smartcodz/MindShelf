import { CircleAlert } from "lucide-react";
import { Button } from "./Button";

interface ErrorMessageProps {
  title?: string;
  message: string;
  onRetry?: () => void; // when given, we show a "Try again" button
}

export function ErrorMessage({
  title = "Something went wrong",
  message,
  onRetry,
}: ErrorMessageProps) {
  return (
    // role="alert" makes screen readers announce this right away
    <div
      role="alert"
      className="mx-auto flex max-w-md flex-col items-center rounded-xl border border-red-200 bg-red-50 px-6 py-10 text-center"
    >
      <CircleAlert className="h-8 w-8 text-red-700" aria-hidden="true" />
      <h2 className="mt-3 font-display text-lg font-semibold text-gray-900">
        {title}
      </h2>
      <p className="mt-1 text-gray-700">{message}</p>
      {onRetry && (
        <div className="mt-5">
          <Button type="button" onClick={onRetry}>
            Try again
          </Button>
        </div>
      )}
    </div>
  );
}
