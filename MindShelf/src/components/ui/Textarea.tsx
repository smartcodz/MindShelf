import { useId } from "react";
import type { TextareaHTMLAttributes } from "react";
import { FormField } from "./FormField";
import { getControlClassName, getDescribedBy } from "../../lib/formStyles";

interface TextareaProps extends Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  "className"
> {
  label: string;
  hint?: string;
  error?: string;
}

export function Textarea({
  label,
  hint,
  error,
  id,
  rows = 5,
  ...textareaProps
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;

  return (
    <FormField id={textareaId} label={label} hint={hint} error={error}>
      <textarea
        {...textareaProps}
        id={textareaId}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={getDescribedBy(
          textareaId,
          Boolean(hint),
          Boolean(error),
        )}
        className={`${getControlClassName(Boolean(error))} min-h-28 resize-y px-3 py-2.5`}
      />
    </FormField>
  );
}
