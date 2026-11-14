import { useState } from "react";
import type { ChangeEvent, FocusEvent, FormEvent, ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import {
  CHECKOUT_FIELD_ORDER,
  EMPTY_CHECKOUT_FORM,
  isCheckoutField,
  toCheckoutValues,
  validateCheckoutField,
  validateCheckoutForm,
} from "../../lib/checkoutValidation";
import type { CheckoutFormErrors, CheckoutFormValues } from "../../types/cart";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Textarea } from "../ui/Textarea";

interface CheckoutFormProps {
  initialValues?: CheckoutFormValues;
  // Called only when every field is valid. The values arrive already tidied.
  onSubmit: (values: CheckoutFormValues) => void;
  submitLabel?: string;
  // Extra content placed just above the submit button (the bank details).
  children?: ReactNode;
}

type FieldChangeEvent = ChangeEvent<HTMLInputElement | HTMLTextAreaElement>;
type FieldBlurEvent = FocusEvent<HTMLInputElement | HTMLTextAreaElement>;

export function CheckoutForm({
  initialValues = EMPTY_CHECKOUT_FORM,
  onSubmit,
  submitLabel = "Send order on WhatsApp",
  children,
}: CheckoutFormProps) {
  const [values, setValues] = useState<CheckoutFormValues>(initialValues);
  const [errors, setErrors] = useState<CheckoutFormErrors>({});
  const [submitFailed, setSubmitFailed] = useState<boolean>(false);

  function handleChange(event: FieldChangeEvent): void {
    const { name, value } = event.target;
    if (!isCheckoutField(name)) return;

    const nextValues: CheckoutFormValues = { ...values, [name]: value };
    setValues(nextValues);

    // Once a field shows an error, re-check it as the person types, so the
    // message disappears the moment the problem is fixed.
    if (errors[name] !== undefined) {
      setErrors((current) => ({
        ...current,
        [name]: validateCheckoutField(name, nextValues),
      }));
    }
  }

  function handleBlur(event: FieldBlurEvent): void {
    const { name } = event.target;
    if (!isCheckoutField(name)) return;

    setErrors((current) => ({
      ...current,
      [name]: validateCheckoutField(name, values),
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    const foundErrors = validateCheckoutForm(values);
    setErrors(foundErrors);

    const firstWrongField = CHECKOUT_FIELD_ORDER.find(
      (field) => foundErrors[field] !== undefined,
    );

    if (firstWrongField !== undefined) {
      setSubmitFailed(true);
      // Move the keyboard to the first problem so nobody has to hunt for it.
      document.getElementById(`checkout-${firstWrongField}`)?.focus();
      return;
    }

    setSubmitFailed(false);
    onSubmit(toCheckoutValues(values));
  }

  const errorCount = Object.values(errors).filter(
    (message) => message !== undefined,
  ).length;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-10">
      <fieldset className="space-y-5">
        <legend className="mb-4 font-display text-xl font-semibold text-gray-900">
          Your details
        </legend>

        <Input
          id="checkout-fullName"
          name="fullName"
          label="Full name"
          autoComplete="name"
          value={values.fullName}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.fullName}
        />

        <Input
          id="checkout-whatsappNumber"
          name="whatsappNumber"
          label="WhatsApp number"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          hint="We will chat with you on this number. Example: 0803 123 4567"
          value={values.whatsappNumber}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.whatsappNumber}
        />

        <Input
          id="checkout-email"
          name="email"
          label="Email (optional)"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.email}
        />
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="mb-4 font-display text-xl font-semibold text-gray-900">
          Delivery address
        </legend>

        <Input
          id="checkout-address"
          name="address"
          label="Street address"
          autoComplete="street-address"
          hint="House number, street and area."
          value={values.address}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.address}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            id="checkout-city"
            name="city"
            label="City or town"
            autoComplete="address-level2"
            value={values.city}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.city}
          />

          <Input
            id="checkout-state"
            name="state"
            label="State"
            autoComplete="address-level1"
            value={values.state}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.state}
          />
        </div>

        <Textarea
          id="checkout-notes"
          name="notes"
          label="Delivery notes (optional)"
          hint="For example: call before you arrive."
          rows={3}
          value={values.notes}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.notes}
        />
      </fieldset>

      {children}

      <div>
        {submitFailed && errorCount > 0 && (
          <p
            role="alert"
            className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
          >
            {errorCount === 1
              ? "One field needs your attention. It is marked in red above."
              : `${errorCount} fields need your attention. They are marked in red above.`}
          </p>
        )}

        <Button type="submit" size="lg" fullWidth>
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
