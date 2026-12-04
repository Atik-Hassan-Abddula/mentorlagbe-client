
import { apiRequest } from "@/services/api";

import type {
  ApplicationListResponse,
  ApplicationResponse,
  CreateApplicationInput,
  UpdateApplicationStatusInput,
  SubmitReviewInput,
  TuitionReviewsResponse,
} from "./types";

// Get applications for the authenticated user.
export function getApplications(token: string) {
  return apiRequest<ApplicationListResponse>("/api/applications", {
    method: "GET",
    token,
  });
}

// Submit a new tuition application.
export function createApplication(
  input: CreateApplicationInput,
  token: string,
) {
  return apiRequest<ApplicationResponse>("/api/applications", {
    method: "POST",
    body: input,
    token,
  });
}

// Accept or reject a student application.
export function updateApplicationStatus(
  applicationId: string,
  input: UpdateApplicationStatusInput,
  token: string,
) {
  return apiRequest<ApplicationResponse>(
    `/api/applications/${applicationId}/status`,
    {
      method: "PATCH",
      body: input,
      token,
    },
  );
}

// Student: Delete own pending application.
export function deleteApplication(applicationId: string, token: string) {
  return apiRequest<{ success: boolean; message: string }>(
    `/api/applications/${applicationId}`,
    {
      method: "DELETE",
      token,
    },
  );
}

// Student: Submit a review for an accepted application.
export function submitApplicationReview(
  applicationId: string,
  input: SubmitReviewInput,
  token: string,
) {
  return apiRequest<ApplicationResponse>(
    `/api/applications/${applicationId}/review`,
    {
      method: "POST",
      body: input,
      token,
    },
  );
}

// Public: Get reviews for a tuition post.
export function getTuitionReviews(tuitionId: string) {
  return apiRequest<TuitionReviewsResponse>(
    `/api/tuitions/${tuitionId}/reviews`,
    {
      method: "GET",
    },
  );
}
