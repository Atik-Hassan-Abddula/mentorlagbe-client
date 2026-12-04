
"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  AlertCircle,
  Bookmark,
  BookOpen,
  CalendarDays,
  GraduationCap,
  LoaderCircle,
  MapPin,
  Trash2,
  Wifi,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth, getDashboardPathForRole } from "@/features/auth";
import { getApplications } from "@/features/applications/api";
import type { TuitionApplication } from "@/features/applications/types";
import {
  getBookmarks,
  removeBookmark,
} from "@/features/bookmarks/api";
import type { Tuition } from "@/features/tuitions/types";

import { StudentOverview } from "./student-overview";

function formatFee(fee: number) {
  return `৳${fee.toLocaleString("en-BD")}`;
}

export function StudentDashboard() {
  const router = useRouter();

  const {
    user,
    role,
    token,
    isAuthenticated,
    isLoading,
  } = useAuth();

  const [applications, setApplications] = useState<TuitionApplication[]>([]);
  const [bookmarks, setBookmarks] = useState<Tuition[]>([]);

  const [isFetching, setIsFetching] = useState(true);
  const [isBookmarksLoading, setIsBookmarksLoading] = useState(true);
  const [removingId, setRemovingId] = useState<string | null>(null);

  const [error, setError] = useState<string | null>(null);
  const [bookmarkError, setBookmarkError] = useState<string | null>(null);

  // Protect Student Dashboard.
  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }

    if (role === "student") return;

    if (role === "tutor" || role === "admin") {
      router.replace(getDashboardPathForRole(role));
      return;
    }

    router.replace("/");
  }, [isAuthenticated, isLoading, role, router]);

  // Fetch Student Applications.
  const loadApplications = useCallback(async () => {
    if (!token) return;

    setIsFetching(true);
    setError(null);

    try {
      const response = await getApplications(token);
      setApplications(response.data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not load your applications. Please try again.",
      );
    } finally {
      setIsFetching(false);
    }
  }, [token]);

  // Fetch Saved Tuitions.
  const loadBookmarks = useCallback(async () => {
    if (!token) return;

    setIsBookmarksLoading(true);
    setBookmarkError(null);

    try {
      const response = await getBookmarks(token);
      setBookmarks(response.data);
    } catch (err) {
      setBookmarkError(
        err instanceof Error
          ? err.message
          : "Could not load your saved tuitions.",
      );
    } finally {
      setIsBookmarksLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (!isLoading && isAuthenticated && role === "student" && token) {
      void loadApplications();
      void loadBookmarks();
    }
  }, [
    isLoading,
    isAuthenticated,
    role,
    token,
    loadApplications,
    loadBookmarks,
  ]);

  // Remove a Saved Tuition.
  const handleRemoveBookmark = async (tuitionId: string) => {
    if (!token || removingId) return;

    setRemovingId(tuitionId);
    setBookmarkError(null);

    try {
      await removeBookmark(tuitionId, token);

      setBookmarks((previous) =>
        previous.filter((tuition) => tuition._id !== tuitionId),
      );
    } catch (err) {
      setBookmarkError(
        err instanceof Error
          ? err.message
          : "Could not remove this saved tuition.",
      );
    } finally {
      setRemovingId(null);
    }
  };

  if (isLoading || !isAuthenticated || !user || role !== "student") {
    return (
      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <div
          className="flex flex-col items-center gap-3 text-center text-sm font-medium text-slate-600 dark:text-slate-400"
          role="status"
          aria-live="polite"
        >
          <LoaderCircle className="size-7 animate-spin text-blue-600" />
          <p>Preparing your student dashboard...</p>
        </div>
      </main>
    );
  }

  const pendingApplications = applications.filter(
    (application) => application.status === "pending",
  ).length;

  const acceptedApplications = applications.filter(
    (application) => application.status === "accepted",
  ).length;

  const rejectedApplications = applications.filter(
    (application) => application.status === "rejected",
  ).length;

  return (
    <main className="flex-1 bg-slate-50 px-4 py-8 dark:bg-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Application Statistics Error */}
        {error && (
          <div
            role="alert"
            className="flex flex-col justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center dark:border-red-900 dark:bg-red-950/30"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 size-5 shrink-0 text-red-600" />

              <div>
                <p className="font-semibold text-red-700 dark:text-red-400">
                  Unable to load application statistics
                </p>

                <p className="mt-1 text-sm text-red-600 dark:text-red-300">
                  {error}
                </p>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              disabled={isFetching}
              onClick={() => void loadApplications()}
              className="shrink-0"
            >
              {isFetching && (
                <LoaderCircle className="mr-2 size-4 animate-spin" />
              )}
              Try Again
            </Button>
          </div>
        )}

        {/* Student Overview */}
        <StudentOverview
          totalApplications={applications.length}
          pendingApplications={pendingApplications}
          acceptedApplications={acceptedApplications}
          rejectedApplications={rejectedApplications}
        />

        {isFetching && (
          <p className="flex items-center justify-center gap-2 text-xs text-slate-500">
            <LoaderCircle className="size-4 animate-spin" />
            Updating application statistics...
          </p>
        )}

        {/* Saved Tuitions */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <Bookmark className="size-5 text-teal-600" />

                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Saved Tuitions
                </h2>
              </div>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Tuition opportunities you have bookmarked for later.
              </p>
            </div>

            <Link
              href="/tuitions"
              className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
            >
              <BookOpen className="size-4" />
              Explore Tuitions
            </Link>
          </div>

          {/* Bookmark Error */}
          {bookmarkError && (
            <div
              role="alert"
              className="flex flex-col justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center dark:border-red-900 dark:bg-red-950/30"
            >
              <p className="text-sm text-red-600 dark:text-red-400">
                {bookmarkError}
              </p>

              <Button
                type="button"
                variant="outline"
                disabled={isBookmarksLoading}
                onClick={() => void loadBookmarks()}
              >
                Try Again
              </Button>
            </div>
          )}

          {/* Loading */}
          {isBookmarksLoading ? (
            <div className="flex min-h-48 flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
              <LoaderCircle className="size-8 animate-spin text-teal-600" />

              <p className="text-sm text-slate-500 dark:text-slate-400">
                Loading your saved tuitions...
              </p>
            </div>
          ) : bookmarkError ? null : bookmarks.length === 0 ? (
            /* Empty State */
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900">
              <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-600 dark:bg-teal-950/40 dark:text-teal-400">
                <Bookmark className="size-8" />
              </div>

              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                No Saved Tuitions Yet
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
                You haven't bookmarked any tuition opportunities yet.
                Explore available tuitions and save the ones you like.
              </p>

              <Link
                href="/tuitions"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
              >
                <BookOpen className="size-4" />
                Explore Tuitions
              </Link>
            </div>
          ) : (
            /* Saved Tuition Cards */
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {bookmarks.map((tuition) => (
                <article
                  key={tuition._id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-800"
                >
                  <div className="flex items-center justify-between gap-3 bg-teal-50 px-5 py-4 dark:bg-teal-950/40">
                    <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-700 dark:bg-teal-900 dark:text-teal-300">
                      {tuition.subject}
                    </span>

                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {tuition.mode}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {tuition.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                      {tuition.classLevel}
                    </p>

                    <div className="mt-5 space-y-3">
                      <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                        <GraduationCap className="size-4 text-teal-600" />
                        <span>{tuition.tutorName}</span>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                        <MapPin className="size-4 text-teal-600" />
                        <span>
                          {tuition.location || "Location not specified"}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                        {tuition.mode === "Online" ? (
                          <Wifi className="size-4 text-teal-600" />
                        ) : (
                          <MapPin className="size-4 text-teal-600" />
                        )}
                        <span>{tuition.mode} Tuition</span>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                        <CalendarDays className="size-4 text-teal-600" />
                        <span>{tuition.daysPerWeek} days per week</span>
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        Monthly Fee
                      </span>

                      <span className="text-lg font-bold text-teal-700 dark:text-teal-400">
                        {formatFee(tuition.monthlyFee)}
                      </span>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <Link
                        href={`/tuitions/${tuition._id}`}
                        className="inline-flex items-center justify-center rounded-xl bg-teal-600 px-3 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
                      >
                        View Details
                      </Link>

                      <button
                        type="button"
                        onClick={() => void handleRemoveBookmark(tuition._id)}
                        disabled={removingId !== null}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 px-3 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/40"
                      >
                        {removingId === tuition._id ? (
                          <LoaderCircle className="size-4 animate-spin" />
                        ) : (
                          <Trash2 className="size-4" />
                        )}

                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
