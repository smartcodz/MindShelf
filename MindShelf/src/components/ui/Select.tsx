import { useId } from "react";
import type { SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { FormField } from "./FormField";
import { getControlClassName, getDescribedBy } from "../../lib/formStyles";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  "className" | "children"
> {
  label: string;
  options: readonly SelectOption[];
  placeholder?: string; // shown as the first, empty choice
  hint?: string;
  error?: string;
}

export function Select({
  label,
  options,
  placeholder,
  hint,
  error,
  id,
  ...selectProps
}: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;

  return (
    <FormField id={selectId} label={label} hint={hint} error={error}>
      <div className="relative">
        <select
          {...selectProps}
          id={selectId}
          aria-invalid={error ? true : undefined}
          aria-describedby={getDescribedBy(
            selectId,
            Boolean(hint),
            Boolean(error),
          )}
          className={`${getControlClassName(Boolean(error))} h-11 appearance-none pl-3 pr-10`}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500"
          aria-hidden="true"
        />
      </div>
    </FormField>
  );
}
