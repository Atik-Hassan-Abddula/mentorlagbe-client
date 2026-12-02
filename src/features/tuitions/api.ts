
import { apiRequest } from "@/services/api";

import type {
  PendingTuitionsResponse,
  TuitionApprovalInput,
  TuitionApprovalResponse,
  Tuition,
} from "./types";

export interface TuitionsResponse {
  success: boolean;
  results: number;
  data: Tuition[];
}

export interface TuitionResponse {
  success: boolean;
  message: string;
  data: Tuition;
}

// Get all approved and active public tuition posts.
export function getTuitions() {
  return apiRequest<TuitionsResponse>("/api/tuitions", {
    method: "GET",
  });
}

// Get details of one approved and active tuition.
export function getTuitionById(tuitionId: string) {
  return apiRequest<{ success: boolean; data: Tuition }>(
    `/api/tuitions/${tuitionId}`,
    {
      method: "GET",
    },
  );
}

// Get pending tuition posts for Admin Dashboard.
export function getPendingTuitions(token: string) {
  return apiRequest<PendingTuitionsResponse>(
    "/api/tuitions/admin/pending",
    {
      method: "GET",
      token,
    },
  );
}

// Approve or reject a tuition post.
export function updateTuitionApproval(
  tuitionId: string,
  input: TuitionApprovalInput,
  token: string,
) {
  return apiRequest<TuitionApprovalResponse>(
    `/api/tuitions/${tuitionId}/approval`,
    {
      method: "PATCH",
      body: input,
      token,
    },
  );
}

// Get all tuition posts belonging to the logged-in tutor.
export function getMyTuitions(token: string) {
  return apiRequest<TuitionsResponse>("/api/tuitions/my-tuitions", {
    method: "GET",
    token,
  });
}

// Update an existing tuition post.
export function updateTuition(
  tuitionId: string,
  input: Partial<
    Pick<
      Tuition,
      | "title"
      | "subject"
      | "classLevel"
      | "mode"
      | "location"
      | "monthlyFee"
      | "daysPerWeek"
      | "bannerImage"
      | "description"
    >
  >,
  token: string,
) {
  return apiRequest<TuitionResponse>(`/api/tuitions/${tuitionId}`, {
    method: "PATCH",
    body: input,
    token,
  });
}

// Activate or deactivate a tutor's own tuition post.
export function updateTuitionActiveStatus(
  tuitionId: string,
  isActive: boolean,
  token: string,
) {
  return apiRequest<TuitionResponse>(
    `/api/tuitions/${tuitionId}/active`,
    {
      method: "PATCH",
      body: { isActive },
      token,
    },
  );
}
