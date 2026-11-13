import { useState } from "react";
import { CircleAlert, Loader2 } from "lucide-react";
import { Link } from "react-router";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { Textarea } from "../ui/Textarea";
import { CATEGORIES } from "../../lib/constants";
import {
  EMPTY_PRODUCT_FORM,
  PRODUCT_FIELD_ORDER,
  toCreateProductInput,
  validateProductField,
  validateProductForm,
} from "../../lib/productValidation";
import type { CreateProductInput } from "../../types/product";
import type {
  ProductFormErrors,
  ProductFormValues,
} from "../../types/productForm";

// The category choices for the dropdown, built from our single list.
const CATEGORY_OPTIONS = CATEGORIES.map((category) => ({
  value: category,
  label: category,
}));

interface ProductFormProps {
  // Called only when every field is valid.
  onSubmit: (product: CreateProductInput) => void;
  // True while the page is sending the book to the server.
  isSaving: boolean;
  // A message from the server step (for example "server not running").
  submitError: string | null;
}

type FieldElement = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

// A type guard: proves that a text name from the page is one of our fields.
function isFieldName(name: string): name is keyof ProductFormValues {
  return PRODUCT_FIELD_ORDER.some((field) => field === name);
}

export function ProductForm({
  onSubmit,
  isSaving,
  submitError,
}: ProductFormProps) {
  const [values, setValues] = useState<ProductFormValues>(EMPTY_PRODUCT_FORM);
  const [errors, setErrors] = useState<ProductFormErrors>({});
  const [submitAttempted, setSubmitAttempted] = useState<boolean>(false);

  const errorCount = PRODUCT_FIELD_ORDER.filter(
    (field) => errors[field],
  ).length;

  function handleChange(event: React.ChangeEvent<FieldElement>): void {
    const { name, value } = event.target;
    if (!isFieldName(name)) return;

    const nextValues: ProductFormValues = { ...values, [name]: value };
    setValues(nextValues);

    // If this field already shows an error, re-check it while the user fixes it.
    if (errors[name]) {
      setErrors((previous) => ({
        ...previous,
        [name]: validateProductField(name, nextValues),
      }));
    }
  }

  function handleBlur(event: React.FocusEvent<FieldElement>): void {
    const { name, value } = event.target;
    if (!isFieldName(name)) return;

    // Do not shout "required" at someone who is just tabbing past a field.
    if (value.trim() === "" && !errors[name]) return;

    setErrors((previous) => ({
      ...previous,
      [name]: validateProductField(name, values),
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>): void {
    // Stops the browser from reloading the page.
    event.preventDefault();
    if (isSaving) return; // ignore a second click while saving

    const form = event.currentTarget;
    const nextErrors = validateProductForm(values);
    setErrors(nextErrors);
    setSubmitAttempted(true);

    // Send the keyboard to the first wrong field.
    const firstInvalid = PRODUCT_FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      const control = form.elements.namedItem(firstInvalid);
      if (control instanceof HTMLElement) control.focus();
      return;
    }

    onSubmit(toCreateProductInput(values));
  }

  return (
    // noValidate: we show our own friendly messages, not the browser bubbles.
    <form noValidate onSubmit={handleSubmit} aria-busy={isSaving}>
      {submitAttempted && errorCount > 0 && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>
            {errorCount === 1
              ? "Fix 1 field below to save this book."
              : `Fix ${errorCount} fields below to save this book.`}
          </p>
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{submitError}</p>
        </div>
      )}

      {/* A disabled fieldset locks every field inside it while we save. */}
      <fieldset disabled={isSaving} className="min-w-0 border-0 p-0">
        <legend className="sr-only">Book details</legend>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Input
              label="Book title"
              name="name"
              type="text"
              maxLength={100}
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.name}
              required
            />
          </div>

          <Select
            label="Category"
            name="category"
            options={CATEGORY_OPTIONS}
            placeholder="Choose a category"
            value={values.category}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.category}
            required
          />

          <Input
            label="Price in naira"
            name="price"
            type="number"
            inputMode="numeric"
            min={0}
            step={1}
            hint="Whole naira, for example 7500"
            value={values.price}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.price}
            required
          />

          <Input
            label="Copies in stock"
            name="stock"
            type="number"
            inputMode="numeric"
            min={0}
            step={1}
            value={values.stock}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.stock}
            required
          />

          <Input
            label="Rating"
            name="rating"
            type="number"
            inputMode="decimal"
            min={0}
            max={5}
            step={0.1}
            hint="A number from 0 to 5, for example 4.5"
            value={values.rating}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.rating}
            required
          />

          <div className="sm:col-span-2">
            <Input
              label="Cover image address"
              name="image"
              type="url"
              inputMode="url"
              hint="Optional. Leave empty and we draw a cover for you."
              value={values.image}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.image}
            />
          </div>

          <div className="sm:col-span-2">
            <Textarea
              label="Description"
              name="description"
              maxLength={500}
              hint="Two or three sentences about the book."
              value={values.description}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.description}
              required
            />
          </div>
        </div>
      </fieldset>

      <p className="mt-6 text-sm text-gray-600">
        All fields are required except the cover image address.
      </p>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:justify-end">
        <button
          type="submit"
          disabled={isSaving}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-brand-600 px-5 font-semibold text-white transition-colors duration-200 hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-brand-300"
        >
          {isSaving && (
            <Loader2
              className="h-4 w-4 motion-safe:animate-spin"
              aria-hidden="true"
            />
          )}
          {isSaving ? "Saving..." : "Save book"}
        </button>

        <Link
          to="/products"
          aria-disabled={isSaving}
          tabIndex={isSaving ? -1 : undefined}
          className={`inline-flex min-h-11 items-center justify-center rounded-lg px-5 font-semibold text-gray-700 transition-colors duration-200 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
            isSaving ? "pointer-events-none opacity-50" : ""
          }`}
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
