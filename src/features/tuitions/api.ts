
import { apiRequest } from "@/services/api";

import type {
  PendingTuitionsResponse,
  TuitionApprovalInput,
  TuitionApprovalResponse,
  Tuition,
} from "./types";

export interface TuitionPagination {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  limit: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface TuitionsResponse {
  success: boolean;
  results: number;
  pagination?: TuitionPagination;
  data: Tuition[];
}

export interface TuitionResponse {
  success: boolean;
  message: string;
  data: Tuition;
}

export interface TuitionListFilters {
  search?: string;
  classLevel?: string;
  mode?: "Online" | "Offline";
  subject?: string;
  location?: string;
  page?: number;
  limit?: number;
}

// Get approved and active tuition posts with server-side filters and pagination.
export function getTuitions(filters: TuitionListFilters = {}) {
  const params = new URLSearchParams();

  if (filters.search?.trim()) {
    params.set("search", filters.search.trim());
  }

  if (filters.classLevel?.trim()) {
    params.set("classLevel", filters.classLevel.trim());
  }

  if (filters.mode) {
    params.set("mode", filters.mode);
  }

  if (filters.subject?.trim()) {
    params.set("subject", filters.subject.trim());
  }

  if (filters.location?.trim()) {
    params.set("location", filters.location.trim());
  }

  if (filters.page !== undefined) {
    params.set("page", String(filters.page));
  }

  if (filters.limit !== undefined) {
    params.set("limit", String(filters.limit));
  }

  const queryString = params.toString();
  const endpoint = queryString
    ? `/api/tuitions?${queryString}`
    : "/api/tuitions";

  return apiRequest<TuitionsResponse>(endpoint, {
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

// Delete a tutor's own tuition post and its related applications.
export function deleteTuition(tuitionId: string, token: string) {
  return apiRequest<{ success: boolean; message: string }>(
    `/api/tuitions/${tuitionId}`,
    {
      method: "DELETE",
      token,
    },
  );
}
