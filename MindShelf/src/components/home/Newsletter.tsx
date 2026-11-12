import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { CircleCheck } from "lucide-react";

const EMAIL_ERROR = "Enter a valid email address, like name@example.com.";

// A simple check: some text, an @, some text, a dot, some text, no spaces.
function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function Newsletter() {
  const [email, setEmail] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [isSubscribed, setIsSubscribed] = useState<boolean>(false);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setEmail(event.target.value);
    if (error) {
      setError("");
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isValidEmail(email)) {
      setError(EMAIL_ERROR);
      return;
    }

    // IMPORTANT: this does NOT save the email anywhere yet.
    // Before launch, connect a real service (see the launch checklist in Part 13).
    setError("");
    setIsSubscribed(true);
  }

  function handleReset() {
    setEmail("");
    setError("");
    setIsSubscribed(false);
  }

  const hasError = error !== "";

  return (
    <section aria-labelledby="newsletter-heading" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 sm:pb-20 lg:px-8">
        <div className="grid gap-8 rounded-2xl bg-brand-50 px-6 py-10 sm:px-10 lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-14 lg:py-12">
          <div>
            <h2
              id="newsletter-heading"
              className="text-2xl font-semibold text-gray-900 sm:text-3xl"
            >
              Get new books and events by email
            </h2>
            <p className="mt-3 max-w-md text-gray-600">
              We will email you when new books arrive or event registration
              opens.
            </p>
          </div>

          {isSubscribed ? (
            <div className="flex flex-col items-start gap-2">
              <p className="flex items-start gap-2 font-medium text-green-800">
                <CircleCheck
                  className="mt-0.5 h-5 w-5 shrink-0"
                  aria-hidden="true"
                />
                You are subscribed. We will email you about new books and
                events.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-700 transition-colors duration-200 hover:text-brand-800 hover:underline"
              >
                Use a different email
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                <div className="flex-1">
                  <label
                    htmlFor="newsletter-email"
                    className="block text-sm font-medium text-gray-900"
                  >
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={email}
                    onChange={handleChange}
                    aria-invalid={hasError}
                    aria-describedby={hasError ? "newsletter-error" : undefined}
                    className={`mt-1 min-h-12 w-full rounded-lg border bg-white px-4 text-base text-gray-900 transition-colors duration-200 focus:border-brand-500 ${
                      hasError ? "border-red-600" : "border-gray-300"
                    }`}
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-12 items-center justify-center rounded-lg bg-brand-600 px-6 text-base font-semibold text-white transition-colors duration-200 hover:bg-brand-700"
                >
                  Subscribe
                </button>
              </div>
              <div aria-live="polite">
                {hasError && (
                  <p
                    id="newsletter-error"
                    className="mt-2 text-sm text-red-700"
                  >
                    {error}
                  </p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
