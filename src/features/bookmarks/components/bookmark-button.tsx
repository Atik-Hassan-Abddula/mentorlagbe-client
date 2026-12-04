
"use client";

import { useState } from "react";
import { Bookmark, LoaderCircle } from "lucide-react";

import { useAuth } from "@/features/auth/use-auth";
import { useBookmarks } from "../bookmark-context";

interface BookmarkButtonProps {
  tuitionId: string;
  className?: string;
}

export function BookmarkButton({
  tuitionId,
  className = "",
}: BookmarkButtonProps) {
  const { user, role, isLoading: isAuthLoading } = useAuth();

  const {
    savedTuitionIds,
    isLoading: isBookmarkLoading,
    isUpdating,
    toggleBookmark,
  } = useBookmarks();

  const [error, setError] = useState("");

  const isSaved = savedTuitionIds.has(tuitionId);
  const isButtonLoading = isUpdating(tuitionId);

  async function handleBookmark() {
    setError("");

    try {
      await toggleBookmark(tuitionId);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update bookmark.",
      );
    }
  }

  if (isAuthLoading || !user || role !== "student") {
    return null;
  }

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={handleBookmark}
        disabled={isBookmarkLoading || isButtonLoading}
        aria-label={isSaved ? "Remove saved tuition" : "Save tuition"}
        aria-pressed={isSaved}
        title={isSaved ? "Remove from saved tuitions" : "Save tuition"}
        className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${
          isSaved
            ? "border-teal-200 bg-teal-50 text-teal-700 hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-300"
            : "border-slate-200 bg-white text-slate-600 hover:border-teal-500 hover:text-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-teal-400"
        } ${className}`}
      >
        {isBookmarkLoading || isButtonLoading ? (
          <LoaderCircle className="size-4 animate-spin" />
        ) : (
          <Bookmark
            className={`size-4 ${isSaved ? "fill-current" : ""}`}
          />
        )}

        {isSaved ? "Saved" : "Save Tuition"}
      </button>

      {error && (
        <p
          className="text-xs text-red-600 dark:text-red-400"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}
