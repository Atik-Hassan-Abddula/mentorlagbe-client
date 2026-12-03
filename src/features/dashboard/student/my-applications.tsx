
"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  BookOpen,
  CalendarDays,
  Clock3,
  LoaderCircle,
  Mail,
  RefreshCw,
  Wallet,
  XCircle,
  CheckCircle2,
  Trash2,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth, getDashboardPathForRole } from "@/features/auth";
import {
  getApplications,
  deleteApplication,
} from "@/features/applications/api";
import type { TuitionApplication } from "@/features/applications/types";

function formatDate(date: string | Date) {
  return new Date(date).toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatFee(amount: number) {
  return new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(amount);
}

function StatusBadge({ status }: { status: TuitionApplication["status"] }) {
  const styles = {
    pending:
      "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400",
    accepted:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400",
    rejected:
      "bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400",
  };

  const icons = {
    pending: Clock3,
    accepted: CheckCircle2,
    rejected: XCircle,
  };

  const Icon = icons[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold capitalize ${styles[status]}`}
    >
      <Icon className="size-3.5" />
      {status}
    </span>
  );
}

export function MyApplications() {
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

  const [selectedApplication, setSelectedApplication] =
    useState<TuitionApplication | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  // Student authentication protection.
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

  // Load applications from backend.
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
          : "Unable to load your applications.",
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

  // Open delete confirmation.
  const openDeleteConfirmation = (application: TuitionApplication) => {
    if (application.status !== "pending" || deletingId) return;

    setDeleteError(null);
    setSelectedApplication(application);
  };

  // Close delete confirmation.
  const closeDeleteConfirmation = () => {
    if (deletingId) return;

    setSelectedApplication(null);
    setDeleteError(null);
  };

  // Delete own pending application.
  const handleDeleteApplication = async () => {
    if (!selectedApplication || !token || deletingId) return;

    const applicationId = selectedApplication._id;

    setDeletingId(applicationId);
    setDeleteError(null);

    try {
      await deleteApplication(applicationId, token);

      setApplications((current) =>
        current.filter((app) => app._id !== applicationId),
      );

      setSelectedApplication(null);
    } catch (err) {
      setDeleteError(
        err instanceof Error
          ? err.message
          : "Unable to delete your application.",
      );
    } finally {
      setDeletingId(null);
    }
  };

  if (isLoading || !isAuthenticated || !user || role !== "student") {
    return (
      <main className="flex flex-1 items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3 text-slate-500">
          <LoaderCircle className="size-8 animate-spin text-blue-600" />
          <p className="text-sm font-medium">
            Preparing your applications...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-slate-50 px-4 py-8 dark:bg-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-7">

        {/* Page Header */}
        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-600">
              <BookOpen className="size-4" />
              Student Workspace
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              My Applications
            </h1>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Track your tuition applications and check their latest status.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={() => void loadApplications()}
            disabled={isFetching}
            className="gap-2"
          >
            <RefreshCw
              className={`size-4 ${isFetching ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
        </section>

        {/* Application Count */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="rounded-2xl transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-950/5">
            <CardContent className="p-5">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Total Applications
              </p>
              <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
                {applications.length}
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-950/5">
            <CardContent className="p-5">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Pending Applications
              </p>
              <p className="mt-2 text-3xl font-extrabold text-amber-600">
                {applications.filter((app) => app.status === "pending").length}
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-950/5">
            <CardContent className="p-5">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Accepted Applications
              </p>
              <p className="mt-2 text-3xl font-extrabold text-emerald-600">
                {applications.filter((app) => app.status === "accepted").length}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Error State */}
        {error && (
          <div
            role="alert"
            className="flex flex-col justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center dark:border-red-900 dark:bg-red-950/30"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 size-5 shrink-0 text-red-600" />
              <div>
                <p className="font-semibold text-red-700 dark:text-red-400">
                  Something went wrong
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
            >
              Try Again
            </Button>
          </div>
        )}

        {/* Loading State */}
        {isFetching && applications.length === 0 && !error && (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-900">
            <LoaderCircle className="size-8 animate-spin text-blue-600" />
            <p className="mt-3 text-sm text-slate-500">
              Loading your applications...
            </p>
          </div>
        )}

        {/* Empty State */}
        {!isFetching && !error && applications.length === 0 && (
          <Card className="rounded-2xl border-dashed">
            <CardContent className="flex flex-col items-center px-5 py-16 text-center">
              <div className="flex size-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-950/50">
                <BookOpen className="size-8" />
              </div>

              <h2 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
                No Applications Yet
              </h2>

              <p className="mt-2 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
                You haven&apos;t applied to any tuition yet. Explore available
                tuition opportunities and find the right mentor.
              </p>

              <Button
                className="mt-6 gap-2"
                onClick={() => router.push("/tuitions")}
              >
                Browse Tuitions
                <BookOpen className="size-4" />
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Application List */}
        {applications.length > 0 && (
          <section className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Application History
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Your submitted tuition applications.
              </p>
            </div>

            {applications.map((application) => (
              <Card
                key={application._id}
                className="overflow-hidden rounded-2xl border-slate-200 shadow-sm transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-950/5 dark:border-slate-800"
              >
                <CardContent className="space-y-5 p-5 sm:p-6">

                  {/* Title and Status */}
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {application.tuitionTitle}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        {application.subject}
                      </p>
                    </div>

                    <StatusBadge status={application.status} />
                  </div>

                  {/* Details */}
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="flex items-center gap-3">
                      <div className="flex size-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-950/50">
                        <Wallet className="size-5" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Monthly Fee
                        </p>
                        <p className="font-bold text-slate-900 dark:text-white">
                          {formatFee(application.monthlyFee)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex size-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-950/50">
                        <Mail className="size-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Tutor Email
                        </p>
                        <p className="break-all text-sm font-semibold text-slate-900 dark:text-white">
                          {application.tutorEmail}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950/50">
                        <CalendarDays className="size-5" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Applied Date
                        </p>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          {formatDate(application.appliedAt)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Preferred Schedule */}
                  <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      Preferred Schedule
                    </p>
                    <p className="mt-2 text-sm text-slate-800 dark:text-slate-200">
                      {application.preferredSchedule}
                    </p>
                  </div>

                  {/* Student Note */}
                  {application.studentNote && (
                    <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        Your Note
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">
                        {application.studentNote}
                      </p>
                    </div>
                  )}

                  {/* Delete Pending Application */}
                  {application.status === "pending" && (
                    <div className="flex justify-end border-t border-slate-100 pt-4 dark:border-slate-800">
                      <Button
                        type="button"
                        variant="destructive"
                        className="gap-2"
                        disabled={deletingId !== null}
                        onClick={() =>
                          openDeleteConfirmation(application)
                        }
                      >
                        <Trash2 className="size-4" />
                        Cancel Application
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </section>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      {selectedApplication && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeDeleteConfirmation();
            }
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-application-title"
            aria-describedby="delete-application-description"
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex size-12 items-center justify-center rounded-xl bg-red-100 text-red-600 dark:bg-red-950/50 dark:text-red-400">
                <Trash2 className="size-6" />
              </div>

              <button
                type="button"
                onClick={closeDeleteConfirmation}
                disabled={deletingId !== null}
                aria-label="Close confirmation dialog"
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="size-5" />
              </button>
            </div>

            <h2
              id="delete-application-title"
              className="mt-5 text-xl font-bold text-slate-900 dark:text-white"
            >
              Cancel Application?
            </h2>

            <p
              id="delete-application-description"
              className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400"
            >
              Are you sure you want to cancel your application for{" "}
              <span className="font-bold text-slate-900 dark:text-white">
                {selectedApplication.tuitionTitle}
              </span>
              ? This action cannot be undone.
            </p>

            {deleteError && (
              <div
                role="alert"
                className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300"
              >
                {deleteError}
              </div>
            )}

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={closeDeleteConfirmation}
                disabled={deletingId !== null}
              >
                Keep Application
              </Button>

              <Button
                type="button"
                variant="destructive"
                onClick={() => void handleDeleteApplication()}
                disabled={deletingId !== null}
                className="gap-2"
              >
                {deletingId !== null ? (
                  <>
                    <LoaderCircle className="size-4 animate-spin" />
                    Cancelling...
                  </>
                ) : (
                  <>
                    <Trash2 className="size-4" />
                    Yes, Cancel Application
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
