import { CircleAlert, CircleCheck } from "lucide-react";

interface ToastProps {
  message: string;
  variant?: "success" | "error";
}

// A small message that tells the user what just happened.
// role="status" lets screen readers announce it without interrupting.
export function Toast({ message, variant = "success" }: ToastProps) {
  const isError = variant === "error";
  const Icon = isError ? CircleAlert : CircleCheck;

  return (
    <div
      role="status"
      aria-live="polite"
      // Left side on larger screens, so it never covers the WhatsApp button.
      className="fixed inset-x-4 bottom-4 z-50 sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-96"
    >
      <div className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-lg">
        <Icon
          className={`mt-0.5 h-5 w-5 shrink-0 ${
            isError ? "text-red-600" : "text-green-600"
          }`}
          aria-hidden="true"
        />
        <p className="text-sm font-medium text-gray-900">{message}</p>
      </div>
    </div>
  );
}
