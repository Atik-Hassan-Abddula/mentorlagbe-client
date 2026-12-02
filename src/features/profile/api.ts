
import { apiRequest } from "@/services/api";

export interface ProfileData {
  id: string;
  name: string;
  email: string;
  role: "student" | "tutor" | "admin";
  image: string | null;
  phone: string;
  bio: string;
  plan: "free" | "pro";
}

export interface ProfileResponse {
  success: boolean;
  message: string;
  data: ProfileData;
}

export interface UpdateProfileInput {
  name: string;
  image?: string | null;
  phone: string;
  bio: string;
}

export function getMyProfile(token: string) {
  return apiRequest<ProfileData>("/api/users/me", {
    method: "GET",
    token,
    cache: "no-store",
  });
}

export function updateMyProfile(
  input: UpdateProfileInput,
  token: string,
) {
  return apiRequest<ProfileResponse>("/api/users/me", {
    method: "PATCH",
    body: input,
    token,
  });
}
