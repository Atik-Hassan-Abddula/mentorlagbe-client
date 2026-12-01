export type SignupFormValues = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptedTerms: boolean;
};

export type SignupField = keyof SignupFormValues;

export type SignupFormErrors = Partial<Record<SignupField, string>>;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const SIGNUP_FIELD_ORDER: SignupField[] = [
  "name",
  "email",
  "password",
  "confirmPassword",
  "acceptedTerms",
];

export function validateSignup(values: SignupFormValues): SignupFormErrors {
  const errors: SignupFormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();

  if (name.length === 0) {
    errors.name = "Full name is required.";
  } else if (name.length < 2) {
    errors.name = "Full name must be at least 2 characters.";
  } else if (name.length > 100) {
    errors.name = "Full name must be 100 characters or fewer.";
  }

  if (email.length === 0) {
    errors.email = "Email address is required.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (values.password.length === 0) {
    errors.password = "Password is required.";
  } else if (values.password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  } else if (values.password.length > 128) {
    errors.password = "Password must be 128 characters or fewer.";
  }

  if (values.confirmPassword.length === 0) {
    errors.confirmPassword = "Please confirm your password.";
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match.";
  }

  if (!values.acceptedTerms) {
    errors.acceptedTerms = "You must accept the Terms and Conditions.";
  }

  return errors;
}

export function validateSignupField(
  field: SignupField,
  values: SignupFormValues,
): string | undefined {
  return validateSignup(values)[field];
}
