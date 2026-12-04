
import { apiRequest } from "@/services/api";
import type { Tuition } from "@/features/tuitions/types";

export interface BookmarksResponse {
  success: boolean;
  results: number;
  data: Tuition[];
}

export interface BookmarkResponse {
  success: boolean;
  message: string;
  data: {
    tuitionId: string;
    saved: boolean;
  };
}

// Get all saved tuitions of the logged-in student.
export function getBookmarks(token: string) {
  return apiRequest<BookmarksResponse>("/api/bookmarks", {
    method: "GET",
    token,
  });
}

// Save a tuition.
export function addBookmark(tuitionId: string, token: string) {
  return apiRequest<BookmarkResponse>(
    `/api/bookmarks/${tuitionId}`,
    {
      method: "POST",
      token,
    },
  );
}

// Remove a saved tuition.
export function removeBookmark(tuitionId: string, token: string) {
  return apiRequest<BookmarkResponse>(
    `/api/bookmarks/${tuitionId}`,
    {
      method: "DELETE",
      token,
    },
  );
}
