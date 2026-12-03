
"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth, getDashboardPathForRole } from "@/features/auth";
import { getApplications } from "@/features/applications/api";
import type { TuitionApplication } from "@/features/applications/types";

import { StudentOverview } from "./student-overview";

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
  const [isFetching, setIsFetching] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  useEffect(() => {
    if (!isLoading && isAuthenticated && role === "student" && token) {
      void loadApplications();
    }
  }, [isLoading, isAuthenticated, role, token, loadApplications]);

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
      <div className="mx-auto max-w-6xl space-y-6">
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
      </div>
    </main>
  );
}
