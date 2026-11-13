import { useId } from "react";
import type { InputHTMLAttributes } from "react";
import { FormField } from "./FormField";
import { getControlClassName, getDescribedBy } from "../../lib/formStyles";

// "All the normal input props, except className" (so every field looks the same).
interface InputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "className"
> {
  label: string;
  hint?: string;
  error?: string;
}

export function Input({ label, hint, error, id, ...inputProps }: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <FormField id={inputId} label={label} hint={hint} error={error}>
      {/* We spread the native props FIRST, so our own props below always win */}
      <input
        {...inputProps}
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={getDescribedBy(
          inputId,
          Boolean(hint),
          Boolean(error),
        )}
        className={`${getControlClassName(Boolean(error))} h-11 px-3`}
      />
    </FormField>
  );
}
