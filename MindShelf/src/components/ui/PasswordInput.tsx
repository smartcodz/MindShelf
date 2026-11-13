import { useId, useState } from "react";
import type { InputHTMLAttributes } from "react";
import { Eye, EyeOff } from "lucide-react";
import { FormField } from "./FormField";
import { getControlClassName, getDescribedBy } from "../../lib/formStyles";

// Same as Input, but the type is controlled here (password or text),
// so we also remove "type" from the props people can pass.
interface PasswordInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "className" | "type"
> {
  label: string;
  hint?: string;
  error?: string;
}

export function PasswordInput({
  label,
  hint,
  error,
  id,
  ...inputProps
}: PasswordInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const [isVisible, setIsVisible] = useState<boolean>(false);

  return (
    <FormField id={inputId} label={label} hint={hint} error={error}>
      <div className="relative">
        <input
          {...inputProps}
          id={inputId}
          type={isVisible ? "text" : "password"}
          aria-invalid={error ? true : undefined}
          aria-describedby={getDescribedBy(
            inputId,
            Boolean(hint),
            Boolean(error),
          )}
          className={`${getControlClassName(Boolean(error))} h-11 pl-3 pr-12`}
        />
        <button
          type="button"
          onClick={() => setIsVisible((visible) => !visible)}
          aria-label={isVisible ? "Hide password" : "Show password"}
          aria-pressed={isVisible}
          disabled={inputProps.disabled}
          className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-lg text-gray-600 transition-colors duration-150 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 disabled:cursor-not-allowed disabled:text-gray-400"
        >
          {isVisible ? (
            <EyeOff className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Eye className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>
    </FormField>
  );
}
