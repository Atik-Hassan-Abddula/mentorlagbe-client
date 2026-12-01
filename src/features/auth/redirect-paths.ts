import type { UserRole } from "./types";

export function getDashboardPathForRole(role: UserRole | null): string {
  if (role === "student") {
    return "/dashboard/student";
  }

  if (role === "tutor") {
    return "/dashboard/tutor";
  }

  if (role === "admin") {
    return "/dashboard/admin";
  }

  return "/";
}
