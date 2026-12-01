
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
