import { toast } from "sonner";

const TOAST_IDS = {
  signupSuccess: "auth-signup-success",
  signupError: "auth-signup-error",
  loginSuccess: "auth-login-success",
  loginError: "auth-login-error",
  logoutSuccess: "auth-logout-success",
  logoutError: "auth-logout-error",
} as const;

export function showSignupSuccessToast() {
  toast.success("Account Created Successfully!", {
    id: TOAST_IDS.signupSuccess,
    description: "Welcome to MentorLagbe. Your account is ready.",
  });
}

export function showSignupErrorToast(title: string, description: string) {
  toast.error(title, {
    id: TOAST_IDS.signupError,
    description,
  });
}

export function showLoginSuccessToast() {
  toast.success("Login Successful!", {
    id: TOAST_IDS.loginSuccess,
    description: "Welcome back! Continue your learning journey.",
  });
}

export function showLoginErrorToast(title: string, description: string) {
  toast.error(title, {
    id: TOAST_IDS.loginError,
    description,
  });
}

export function showLogoutSuccessToast() {
  toast.success("Logged Out Successfully", {
    id: TOAST_IDS.logoutSuccess,
    description: "You have been logged out successfully! See you again soon.",
  });
}

export function showLogoutErrorToast(description: string) {
  toast.error("Logout Failed", {
    id: TOAST_IDS.logoutError,
    description,
  });
}
