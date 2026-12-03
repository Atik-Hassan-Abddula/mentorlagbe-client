
import { apiRequest } from "@/services/api";

export type AdminUserRole = "student" | "tutor" | "admin";
export type AdminUserPlan = "free" | "pro";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminUserRole;
  plan: AdminUserPlan;
}

export function getAllUsers(token: string) {
  return apiRequest<AdminUser[]>("/api/users", {
    method: "GET",
    token,
    cache: "no-store",
  });
}

export function updateUserRole(
  userId: string,
  role: AdminUserRole,
  token: string,
) {
  return apiRequest<{
    success: boolean;
    message: string;
    data: AdminUser;
  }>(`/api/users/${userId}/role`, {
    method: "PATCH",
    token,
    body: { role },
  });
}
