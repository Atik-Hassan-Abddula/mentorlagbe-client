import { EMAIL_PATTERN } from "./signup-validation";

export type LoginFormValues = {
  email: string;
  password: string;
  rememberMe: boolean;
};

export type LoginField = "email" | "password";

export type LoginFormErrors = Partial<Record<LoginField, string>>;

export const LOGIN_FIELD_ORDER: LoginField[] = ["email", "password"];

export function validateLogin(values: LoginFormValues): LoginFormErrors {
  const errors: LoginFormErrors = {};
  const email = values.email.trim();

  if (email.length === 0) {
    errors.email = "Email address is required.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (values.password.length === 0) {
    errors.password = "Password is required.";
  }

  return errors;
}

export function validateLoginField(
  field: LoginField,
  values: LoginFormValues,
): string | undefined {
  return validateLogin(values)[field];
}
