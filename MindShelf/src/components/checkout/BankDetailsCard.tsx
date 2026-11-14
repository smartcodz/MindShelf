import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { formatPrice } from "../../lib/utils";
import type { BankDetails } from "../../types/site";
import { Button } from "../ui/Button";

interface BankDetailsCardProps {
  bankDetails: BankDetails;
  total: number;
}

type CopyState = "idle" | "copied" | "failed";

// How long "Copied" stays on the button before it goes back to normal.
const COPIED_MESSAGE_MS = 2500;

export function BankDetailsCard({ bankDetails, total }: BankDetailsCardProps) {
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const resetTimer = useRef<number | undefined>(undefined);

  // If the customer leaves the page before the timer ends, cancel it.
  useEffect(() => {
    return () => window.clearTimeout(resetTimer.current);
  }, []);

  async function handleCopy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(bankDetails.accountNumber);
      setCopyState("copied");
    } catch {
      // The browser refused (or has no clipboard on this kind of page).
      setCopyState("failed");
    }

    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => {
      setCopyState("idle");
    }, COPIED_MESSAGE_MS);
  }

  return (
    <section
      aria-labelledby="bank-details-heading"
      className="rounded-xl border border-brand-200 bg-brand-50 p-5 sm:p-6"
    >
      <h2
        id="bank-details-heading"
        className="font-display text-xl font-semibold text-gray-900"
      >
        Pay by bank transfer
      </h2>

      <ol className="mt-4 space-y-3 text-gray-800">
        <li className="flex gap-3">
          <span
            aria-hidden="true"
            className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white"
          >
            1
          </span>
          <span>
            Transfer exactly{" "}
            <strong className="font-semibold">{formatPrice(total)}</strong> to
            the account below.
          </span>
        </li>
        <li className="flex gap-3">
          <span
            aria-hidden="true"
            className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white"
          >
            2
          </span>
          <span>
            Fill in your details above, then tap &ldquo;Send order on
            WhatsApp&rdquo;. Your order message is written for you.
          </span>
        </li>
        <li className="flex gap-3">
          <span
            aria-hidden="true"
            className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white"
          >
            3
          </span>
          <span>
            In the chat, attach your payment receipt and send it. WhatsApp links
            cannot attach files for you, so this step is yours.
          </span>
        </li>
      </ol>

      <dl className="mt-5 space-y-3 rounded-lg bg-white p-4 ring-1 ring-gray-900/5">
        <div className="flex items-baseline justify-between gap-4">
          <dt className="text-sm text-gray-600">Bank</dt>
          <dd className="text-right font-medium text-gray-900">
            {bankDetails.bankName}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <dt className="text-sm text-gray-600">Account name</dt>
          <dd className="text-right font-medium text-gray-900">
            {bankDetails.accountName}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <dt className="text-sm text-gray-600">Account number</dt>
          <dd className="select-all text-right text-2xl font-semibold tracking-wider text-gray-900">
            {bankDetails.accountNumber}
          </dd>
        </div>
      </dl>

      <div className="mt-4">
        <Button
          type="button"
          variant="outline"
          size="sm"
          fullWidth
          onClick={() => {
            void handleCopy();
          }}
        >
          {copyState === "copied" ? (
            <Check className="h-4 w-4 text-green-700" aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4" aria-hidden="true" />
          )}
          {copyState === "copied" ? "Copied" : "Copy account number"}
        </Button>

        {/* Always in the page, so screen readers announce the change.
            min-h-5 keeps the space reserved, so nothing jumps. */}
        <p
          role="status"
          className={`mt-2 min-h-5 text-sm ${
            copyState === "failed" ? "text-red-700" : "text-green-800"
          }`}
        >
          {copyState === "copied" && "Account number copied."}
          {copyState === "failed" &&
            "We could not copy it. Please select the number and copy it by hand."}
        </p>
      </div>

      <p className="mt-2 text-sm text-gray-700">
        We confirm your order once we see your receipt in WhatsApp.
      </p>
    </section>
  );
}
