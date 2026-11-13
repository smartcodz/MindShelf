import { useState } from "react";
import { Link } from "react-router";
import { AuthSubmitButton } from "../components/auth/AuthSubmitButton";
import { FormAlert } from "../components/auth/FormAlert";
import { Input } from "../components/ui/Input";
import { PasswordInput } from "../components/ui/PasswordInput";
import {
  EMPTY_LOGIN_FORM,
  LOGIN_FIELD_ORDER,
  isLoginField,
  validateLoginForm,
} from "../lib/authValidation";
import { wait } from "../lib/wait";
import type { LoginFormErrors, LoginFormValues } from "../types/auth";

type SubmitStatus = "idle" | "submitting" | "done";

export function LoginPage() {
  const [values, setValues] = useState<LoginFormValues>(EMPTY_LOGIN_FORM);
  const [errors, setErrors] = useState<LoginFormErrors>({});
  const [submitAttempted, setSubmitAttempted] = useState<boolean>(false);
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const isSubmitting = status === "submitting";
  const errorCount = LOGIN_FIELD_ORDER.filter((field) => errors[field]).length;

  function handleChange(event: React.ChangeEvent<HTMLInputElement>): void {
    const { name, value } = event.target;
    if (!isLoginField(name)) return;

    const nextValues: LoginFormValues = { ...values, [name]: value };
    setValues(nextValues);

    // Re-check a field that already shows an error while the user fixes it.
    if (errors[name]) {
      const message = validateLoginForm(nextValues)[name];
      setErrors((previous) => ({ ...previous, [name]: message }));
    }
  }

  function handleBlur(event: React.FocusEvent<HTMLInputElement>): void {
    const { name, value } = event.target;
    if (!isLoginField(name)) return;

    // Do not shout "required" at someone who is just tabbing past a field.
    if (value.trim() === "" && !errors[name]) return;

    const message = validateLoginForm(values)[name];
    setErrors((previous) => ({ ...previous, [name]: message }));
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    const nextErrors = validateLoginForm(values);
    setErrors(nextErrors);
    setSubmitAttempted(true);
    setStatus("idle");

    // Send the keyboard to the first wrong field.
    const firstInvalid = LOGIN_FIELD_ORDER.find((field) => nextErrors[field]);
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
        Log in
      </h1>
      <p className="mt-2 text-gray-600">
        Welcome back. Enter your details to continue.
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
              ? "Fix 1 field below to log in."
              : `Fix ${errorCount} fields below to log in.`}
          </FormAlert>
        )}

        {status === "done" && (
          <FormAlert variant="success">
            You are signed in (demo only). Nothing was saved.
          </FormAlert>
        )}

        <fieldset disabled={isSubmitting} className="min-w-0 border-0 p-0">
          <legend className="sr-only">Your login details</legend>

          <div className="space-y-5">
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
              autoComplete="current-password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.password}
              required
            />
          </div>
        </fieldset>

        <div className="mt-6">
          <AuthSubmitButton
            isLoading={isSubmitting}
            idleLabel="Log in"
            loadingLabel="Logging in..."
          />
        </div>
      </form>

      <p className="mt-6 text-center text-sm text-gray-600">
        New to MindShelf?{" "}
        <Link
          to="/register"
          className="rounded font-semibold text-brand-700 hover:text-brand-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}
