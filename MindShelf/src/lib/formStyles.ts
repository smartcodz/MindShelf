// Shared look and accessibility helpers for Input, Select and Textarea.
// Plain TypeScript, no React, so it lives in lib/.

const BASE_CLASSES =
  "w-full rounded-lg border bg-white text-base text-gray-900 transition-colors duration-150 placeholder:text-gray-500 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500";

const NORMAL_CLASSES =
  "border-gray-300 focus:border-brand-500 focus:ring-brand-500";

const ERROR_CLASSES = "border-red-600 focus:border-red-600 focus:ring-red-600";

export function getControlClassName(hasError: boolean): string {
  return `${BASE_CLASSES} ${hasError ? ERROR_CLASSES : NORMAL_CLASSES}`;
}

// Builds the value for aria-describedby, so a screen reader reads the hint and
// the error when the field is focused. These ids must match the ones FormField
// puts on the hint and error text.
export function getDescribedBy(
  id: string,
  hasHint: boolean,
  hasError: boolean,
): string | undefined {
  const ids: string[] = [];
  if (hasHint) ids.push(`${id}-hint`);
  if (hasError) ids.push(`${id}-error`);
  return ids.length > 0 ? ids.join(" ") : undefined;
}
