import { apiRequest } from "@/services/api";

import type {
  PendingTuitionsResponse,
  TuitionApprovalInput,
  TuitionApprovalResponse,
} from "./types";

// Get all pending tuition posts for admin review.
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
