import { ApiError } from "@/services/api";

export type AuthErrorDetails = {
  title: string;
  description: string;
};

const NETWORK_ERROR_DETAILS: AuthErrorDetails = {
  title: "Connection Error",
  description: "Unable to connect to the server. Please try again.",
};

export function isNetworkError(error: unknown): boolean {
  if (error instanceof TypeError) {
    return true;
  }

  if (error instanceof Error) {
    const message = error.message.toLowerCase();
    return (
      message.includes("fetch") ||
      message.includes("network") ||
      message.includes("failed to load")
    );
  }

  return false;
}

/**
 * Maps signup API and network failures to safe, user-facing title/description
 * pairs without leaking internal server details.
 */
export function getSignupErrorDetails(error: unknown): AuthErrorDetails {
  if (error instanceof ApiError) {
    const message = error.message.toLowerCase();

    if (
      error.status === 409 ||
      message.includes("already exists") ||
      message.includes("user_already_exists")
    ) {
      return {
        title: "Email Already Registered",
        description: "This email is already in use. Please sign in instead.",
      };
    }

    if (error.status === 429) {
      return {
        title: "Too Many Attempts",
        description:
          "Too many attempts. Please wait a few minutes and try again.",
      };
    }

    if (error.status === 400) {
      return {
        title: "Invalid Details",
        description: "Please check your details and try again.",
      };
    }

    if (error.status === 401 || error.status === 403) {
      return {
        title: "Session Verification Failed",
        description:
          "Your session could not be verified. Please refresh the page and try again.",
      };
    }

    if (error.status >= 500) {
      return {
        title: "Signup Failed",
        description:
          "We couldn't create your account right now. Please try again, or sign in if you already have an account.",
      };
    }

    return {
      title: "Signup Failed",
      description: "We couldn't create your account. Please try again.",
    };
  }

  if (isNetworkError(error)) {
    return NETWORK_ERROR_DETAILS;
  }

  return {
    title: "Signup Failed",
    description: "We couldn't create your account. Please try again.",
  };
}

type BetterAuthErrorLike = {
  status?: number;
  code?: string;
  message?: string;
};

/**
 * Maps Better Auth sign-in responses, token exchange errors, and network
 * failures to safe, user-facing title/description pairs.
 */
export function getLoginErrorDetails(error: unknown): AuthErrorDetails {
  if (error instanceof ApiError) {
    if (error.status === 401 || error.status === 403) {
      return {
        title: "Login Failed",
        description: "Invalid email or password. Please check your credentials.",
      };
    }

    if (error.status === 429) {
      return {
        title: "Too Many Attempts",
        description:
          "Too many sign-in attempts. Please wait a few minutes and try again.",
      };
    }

    return {
      title: "Login Failed",
      description: "We couldn't sign you in right now. Please try again.",
    };
  }

  if (typeof error === "object" && error !== null) {
    const authError = error as BetterAuthErrorLike;
    const code = typeof authError.code === "string" ? authError.code.toUpperCase() : "";
    const message =
      typeof authError.message === "string" ? authError.message.toLowerCase() : "";

    if (
      authError.status === 401 ||
      code.includes("INVALID_EMAIL_OR_PASSWORD") ||
      code.includes("INVALID_PASSWORD") ||
      code.includes("USER_NOT_FOUND") ||
      message.includes("invalid email or password")
    ) {
      return {
        title: "Login Failed",
        description: "Invalid email or password. Please check your credentials.",
      };
    }

    if (authError.status === 403 || code.includes("EMAIL_NOT_VERIFIED")) {
      return {
        title: "Account Restricted",
        description:
          "Your account could not be signed in. Please verify your details or contact support.",
      };
    }

    if (authError.status === 429) {
      return {
        title: "Too Many Attempts",
        description:
          "Too many sign-in attempts. Please wait a few minutes and try again.",
      };
    }

    if (typeof authError.status === "number" && authError.status === 0) {
      return NETWORK_ERROR_DETAILS;
    }
  }

  if (isNetworkError(error)) {
    return NETWORK_ERROR_DETAILS;
  }

  return {
    title: "Login Failed",
    description: "We couldn't sign you in. Please try again.",
  };
}
