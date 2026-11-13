import type { ReactNode } from "react";
import { CircleAlert, CircleCheck } from "lucide-react";

interface FormAlertProps {
  variant: "error" | "success";
  children: ReactNode;
}

// A box above the form: red for problems, green for good news.
// "alert" interrupts a screen reader, "status" waits politely.
export function FormAlert({ variant, children }: FormAlertProps) {
  const isError = variant === "error";
  const Icon = isError ? CircleAlert : CircleCheck;

  return (
    <div
      role={isError ? "alert" : "status"}
      className={`mb-5 flex items-start gap-2 rounded-lg border px-4 py-3 text-sm ${
        isError
          ? "border-red-200 bg-red-50 text-red-800"
          : "border-green-200 bg-green-50 text-green-800"
      }`}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <p>{children}</p>
    </div>
  );
}
