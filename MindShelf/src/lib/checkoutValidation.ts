// Pure TypeScript, no React: it checks the checkout form and tidies the values.
import type { CheckoutFormErrors, CheckoutFormValues } from "../types/cart";

export const EMPTY_CHECKOUT_FORM: CheckoutFormValues = {
  fullName: "",
  whatsappNumber: "",
  email: "",
  address: "",
  city: "",
  state: "",
  notes: "",
};

// The order the fields appear on screen. We use it to find the FIRST wrong field.
export const CHECKOUT_FIELD_ORDER: readonly (keyof CheckoutFormValues)[] = [
  "fullName",
  "whatsappNumber",
  "email",
  "address",
  "city",
  "state",
  "notes",
];

// A "type guard": after this returns true, TypeScript knows the text is the
// name of a real form field.
export function isCheckoutField(
  name: string,
): name is keyof CheckoutFormValues {
  return CHECKOUT_FIELD_ORDER.some((field) => field === name);
}

// 0803..., +234803... or 234803... followed by the rest of the number.
// After the 0 or 234 comes 7, 8 or 9, then 0 or 1, then 8 more digits.
const NIGERIAN_NUMBER = /^(?:\+?234|0)[789][01]\d{8}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// People type "0803 123 4567" or "0803-123-4567". We ignore those symbols.
function stripPhoneFormatting(text: string): string {
  return text.replace(/[\s\-().]/g, "");
}

export function isNigerianPhoneNumber(text: string): boolean {
  return NIGERIAN_NUMBER.test(stripPhoneFormatting(text));
}

// Writes a VALID number the same way every time: +2348031234567.
// Only call this AFTER isNigerianPhoneNumber returned true.
export function normalizeNigerianPhoneNumber(text: string): string {
  const compact = stripPhoneFormatting(text);
  const withoutPrefix = compact.replace(/^(?:\+?234|0)/, "");
  return `+234${withoutPrefix}`;
}

export function validateCheckoutForm(
  values: CheckoutFormValues,
): CheckoutFormErrors {
  const errors: CheckoutFormErrors = {};

  const fullName = values.fullName.trim();
  if (fullName === "") {
    errors.fullName = "Enter your full name.";
  } else if (fullName.length < 2) {
    errors.fullName = "Your name needs at least 2 characters.";
  } else if (fullName.length > 80) {
    errors.fullName = "Shorten your name to 80 characters or fewer.";
  }

  const whatsappNumber = values.whatsappNumber.trim();
  if (whatsappNumber === "") {
    errors.whatsappNumber = "Enter your WhatsApp number.";
  } else if (!isNigerianPhoneNumber(whatsappNumber)) {
    errors.whatsappNumber =
      "Enter a Nigerian mobile number, for example 0803 123 4567 or +234 803 123 4567.";
  }

  // Email is optional, so we only check it when something was typed.
  const email = values.email.trim();
  if (email !== "" && !EMAIL.test(email)) {
    errors.email = "Enter a valid email address, for example ada@example.com.";
  }

  const address = values.address.trim();
  if (address === "") {
    errors.address = "Enter your delivery address.";
  } else if (address.length < 5) {
    errors.address = "Add more detail, such as house number and street.";
  } else if (address.length > 200) {
    errors.address = "Shorten the address to 200 characters or fewer.";
  }

  const city = values.city.trim();
  if (city === "") {
    errors.city = "Enter your city or town.";
  } else if (city.length > 60) {
    errors.city = "Shorten the city to 60 characters or fewer.";
  }

  const state = values.state.trim();
  if (state === "") {
    errors.state = "Enter your state.";
  } else if (state.length > 60) {
    errors.state = "Shorten the state to 60 characters or fewer.";
  }

  if (values.notes.trim().length > 300) {
    errors.notes = "Shorten the notes to 300 characters or fewer.";
  }

  return errors;
}

// Checks the whole form, then returns the message for just one field.
export function validateCheckoutField(
  field: keyof CheckoutFormValues,
  values: CheckoutFormValues,
): string | undefined {
  return validateCheckoutForm(values)[field];
}

// Cleans the values after validation passed: trimmed text and a tidy phone
// number. This is what goes into the WhatsApp message.
export function toCheckoutValues(
  values: CheckoutFormValues,
): CheckoutFormValues {
  return {
    fullName: values.fullName.trim(),
    whatsappNumber: normalizeNigerianPhoneNumber(values.whatsappNumber),
    email: values.email.trim(),
    address: values.address.trim(),
    city: values.city.trim(),
    state: values.state.trim(),
    notes: values.notes.trim(),
  };
}
