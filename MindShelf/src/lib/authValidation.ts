// Pure TypeScript, no React: it only checks text and returns messages.
import type {
  LoginFormErrors,
  LoginFormValues,
  RegisterFormErrors,
  RegisterFormValues,
} from "../types/auth";

export const EMPTY_LOGIN_FORM: LoginFormValues = {
  email: "",
  password: "",
};

export const EMPTY_REGISTER_FORM: RegisterFormValues = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

// The order the fields appear on screen (used to find the FIRST wrong field).
export const LOGIN_FIELD_ORDER: readonly (keyof LoginFormValues)[] = [
  "email",
  "password",
];

export const REGISTER_FIELD_ORDER: readonly (keyof RegisterFormValues)[] = [
  "fullName",
  "email",
  "password",
  "confirmPassword",
];

// Type guards: prove to TypeScript that a text name is one of our fields.
export function isLoginField(name: string): name is keyof LoginFormValues {
  return LOGIN_FIELD_ORDER.some((field) => field === name);
}

export function isRegisterField(
  name: string,
): name is keyof RegisterFormValues {
  return REGISTER_FIELD_ORDER.some((field) => field === name);
}

// A simple check: something@something.something, with no spaces.
function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateEmail(rawEmail: string): string | undefined {
  const email = rawEmail.trim();
  if (email === "") return "Enter your email address.";
  if (!isValidEmail(email)) {
    return "Enter a valid email address, for example ada@example.com.";
  }
  return undefined;
}

export function validateLoginForm(values: LoginFormValues): LoginFormErrors {
  const errors: LoginFormErrors = {};

  const emailError = validateEmail(values.email);
  if (emailError) errors.email = emailError;

  if (values.password === "") {
    errors.password = "Enter your password.";
  }

  return errors;
}

export function validateRegisterForm(
  values: RegisterFormValues,
): RegisterFormErrors {
  const errors: RegisterFormErrors = {};

  const fullName = values.fullName.trim();
  if (fullName === "") {
    errors.fullName = "Enter your full name.";
  } else if (fullName.length < 2) {
    errors.fullName = "Your name needs at least 2 characters.";
  }

  const emailError = validateEmail(values.email);
  if (emailError) errors.email = emailError;

  if (values.password === "") {
    errors.password = "Create a password.";
  } else if (values.password.length < 8) {
    errors.password = "Use at least 8 characters.";
  } else if (!/[A-Za-z]/.test(values.password) || !/\d/.test(values.password)) {
    errors.password = "Include at least one letter and one number.";
  }

  if (values.confirmPassword === "") {
    errors.confirmPassword = "Type your password again to confirm it.";
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword =
      "The passwords do not match. Type the same password again.";
  }

  return errors;
}
