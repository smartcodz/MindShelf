// Form values are always text, just like the book form.
export interface LoginFormValues {
  email: string;
  password: string;
}

export interface RegisterFormValues {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

// A field has a message only when something is wrong with it.
export type LoginFormErrors = Partial<Record<keyof LoginFormValues, string>>;
export type RegisterFormErrors = Partial<
  Record<keyof RegisterFormValues, string>
>;
