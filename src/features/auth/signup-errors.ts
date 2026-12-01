import { getSignupErrorDetails } from "./auth-errors";

export function getSignupErrorMessage(error: unknown): string {
  return getSignupErrorDetails(error).description;
}
