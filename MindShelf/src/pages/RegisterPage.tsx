import { useState } from "react";
import { Link } from "react-router";
import { AuthSubmitButton } from "../components/auth/AuthSubmitButton";
import { FormAlert } from "../components/auth/FormAlert";
import { Input } from "../components/ui/Input";
import { PasswordInput } from "../components/ui/PasswordInput";
import {
  EMPTY_REGISTER_FORM,
  REGISTER_FIELD_ORDER,
  isRegisterField,
  validateRegisterForm,
} from "../lib/authValidation";
import { wait } from "../lib/wait";
import type { RegisterFormErrors, RegisterFormValues } from "../types/auth";

type SubmitStatus = "idle" | "submitting" | "done";

export function RegisterPage() {
  const [values, setValues] = useState<RegisterFormValues>(EMPTY_REGISTER_FORM);
  const [errors, setErrors] = useState<RegisterFormErrors>({});
  const [submitAttempted, setSubmitAttempted] = useState<boolean>(false);
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const isSubmitting = status === "submitting";
  const errorCount = REGISTER_FIELD_ORDER.filter(
    (field) => errors[field],
  ).length;

  function handleChange(event: React.ChangeEvent<HTMLInputElement>): void {
    const { name, value } = event.target;
    if (!isRegisterField(name)) return;

    const nextValues: RegisterFormValues = { ...values, [name]: value };
    setValues(nextValues);

    // Re-check fields that already show an error while the user fixes them.
    const fresh = validateRegisterForm(nextValues);
    setErrors((previous) => {
      const next: RegisterFormErrors = { ...previous };
      if (previous[name]) next[name] = fresh[name];
      // Changing the password can fix or break the "confirm" message too.
      if (name === "password" && previous.confirmPassword) {
        next.confirmPassword = fresh.confirmPassword;
      }
      return next;
    });
  }

  function handleBlur(event: React.FocusEvent<HTMLInputElement>): void {
    const { name, value } = event.target;
    if (!isRegisterField(name)) return;

    // Do not shout "required" at someone who is just tabbing past a field.
    if (value === "" && !errors[name]) return;

    const message = validateRegisterForm(values)[name];
    setErrors((previous) => ({ ...previous, [name]: message }));
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    const nextErrors = validateRegisterForm(values);
    setErrors(nextErrors);
    setSubmitAttempted(true);
    setStatus("idle");

    // Send the keyboard to the first wrong field.
    const firstInvalid = REGISTER_FIELD_ORDER.find(
      (field) => nextErrors[field],
    );
    if (firstInvalid) {
      const control = form.elements.namedItem(firstInvalid);
      if (control instanceof HTMLElement) control.focus();
      return;
    }

    // DEMO ONLY: pretend to talk to a server for one second.
    setStatus("submitting");
    await wait(1000);
    setStatus("done");
  }

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold text-gray-900">
        Create your account
      </h1>
      <p className="mt-2 text-gray-600">
        Join MindShelf to order books and register for events.
      </p>

      <form
        noValidate
        onSubmit={(event) => {
          void handleSubmit(event);
        }}
        aria-busy={isSubmitting}
        className="mt-8"
      >
        {submitAttempted && errorCount > 0 && (
          <FormAlert variant="error">
            {errorCount === 1
              ? "Fix 1 field below to create your account."
              : `Fix ${errorCount} fields below to create your account.`}
          </FormAlert>
        )}

        {status === "done" && (
          <FormAlert variant="success">
            Account created (demo only). Nothing was saved.
          </FormAlert>
        )}

        <fieldset disabled={isSubmitting} className="min-w-0 border-0 p-0">
          <legend className="sr-only">Your account details</legend>

          <div className="space-y-5">
            <Input
              label="Full name"
              name="fullName"
              type="text"
              autoComplete="name"
              value={values.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.fullName}
              required
            />

            <Input
              label="Email address"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.email}
              required
            />

            <PasswordInput
              label="Password"
              name="password"
              autoComplete="new-password"
              hint="At least 8 characters, with a letter and a number."
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.password}
              required
            />

            <PasswordInput
              label="Confirm password"
              name="confirmPassword"
              autoComplete="new-password"
              value={values.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.confirmPassword}
              required
            />
          </div>
        </fieldset>

        <div className="mt-6">
          <AuthSubmitButton
            isLoading={isSubmitting}
            idleLabel="Create account"
            loadingLabel="Creating account..."
          />
        </div>
      </form>

      <p className="mt-6 text-center text-sm text-gray-600">
        Already have an account?{" "}
        <Link
          to="/login"
          className="rounded font-semibold text-brand-700 hover:text-brand-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          Log in
        </Link>
      </p>
    </div>
  );
}
