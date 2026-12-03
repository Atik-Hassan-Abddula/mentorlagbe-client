
"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  LoaderCircle,
  Mail,
  Phone,
  RefreshCw,
  Users,
  Wallet,
  XCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth, getDashboardPathForRole } from "@/features/auth";
import {
  getApplications,
  updateApplicationStatus,
} from "@/features/applications/api";
import type {
  TuitionApplication,
  ApplicationStatus,
} from "@/features/applications/types";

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

function StatusBadge({ status }: { status: ApplicationStatus }) {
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

export function TutorApplicants() {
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
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Protect this page from unauthenticated users and other roles.
  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }

    if (role === "tutor") return;

    if (role === "student" || role === "admin") {
      router.replace(getDashboardPathForRole(role));
      return;
    }

    router.replace("/");
  }, [isAuthenticated, isLoading, role, router]);

  // Load applications belonging to the authenticated tutor.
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
          : "Unable to load student applications.",
      );
    } finally {
      setIsFetching(false);
    }
  }, [token]);

  useEffect(() => {
    if (!isLoading && isAuthenticated && role === "tutor" && token) {
      void loadApplications();
    }
  }, [isLoading, isAuthenticated, role, token, loadApplications]);

  // Accept or reject a student application.
  const handleStatusChange = async (
    applicationId: string,
    status: "accepted" | "rejected",
  ) => {
    if (!token) return;

    setUpdatingId(applicationId);
    setError(null);

    try {
      const response = await updateApplicationStatus(
        applicationId,
        { status },
        token,
      );

      setApplications((previous) =>
        previous.map((application) =>
          application._id === applicationId
            ? response.data
            : application,
        ),
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update application status.",
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const pendingCount = applications.filter(
    (application) => application.status === "pending",
  ).length;

  const acceptedCount = applications.filter(
    (application) => application.status === "accepted",
  ).length;

  const rejectedCount = applications.filter(
    (application) => application.status === "rejected",
  ).length;

  if (isLoading || !isAuthenticated || !user || role !== "tutor") {
    return (
      <main className="flex flex-1 items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3 text-slate-500">
          <LoaderCircle className="size-8 animate-spin text-blue-600" />
          <p className="text-sm font-medium">
            Preparing your applicants...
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
              <Users className="size-4" />
              Tutor Workspace
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Student Applicants
            </h1>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Review student applications and manage their application status.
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

        {/* Application Statistics */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="rounded-2xl transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-950/5">
            <CardContent className="p-5">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Total Applicants
              </p>
              <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
                {applications.length}
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-950/5">
            <CardContent className="p-5">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Pending
              </p>
              <p className="mt-2 text-3xl font-extrabold text-amber-600">
                {pendingCount}
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-950/5">
            <CardContent className="p-5">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Accepted
              </p>
              <p className="mt-2 text-3xl font-extrabold text-emerald-600">
                {acceptedCount}
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-950/5">
            <CardContent className="p-5">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Rejected
              </p>
              <p className="mt-2 text-3xl font-extrabold text-rose-600">
                {rejectedCount}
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
              Loading student applications...
            </p>
          </div>
        )}

        {/* Empty State */}
        {!isFetching && !error && applications.length === 0 && (
          <Card className="rounded-2xl border-dashed">
            <CardContent className="flex flex-col items-center px-5 py-16 text-center">
              <div className="flex size-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-950/50">
                <Users className="size-8" />
              </div>

              <h2 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
                No Applicants Yet
              </h2>

              <p className="mt-2 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
                You haven&apos;t received any applications yet. Once students apply
                to your approved tuition posts, their applications will appear here.
              </p>

              <Button
                className="mt-6 gap-2"
                onClick={() => router.push("/dashboard/tutor/my-tuitions")}
              >
                <BookOpen className="size-4" />
                View My Tuitions
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Applicants List */}
        {applications.length > 0 && (
          <section className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Application Requests
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Students who applied to your tuition posts.
              </p>
            </div>

            {applications.map((application) => {
              const isUpdating = updatingId === application._id;

              return (
                <Card
                  key={application._id}
                  className="overflow-hidden rounded-2xl border-slate-200 shadow-sm transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-950/5 dark:border-slate-800"
                >
                  <CardContent className="space-y-5 p-5 sm:p-6">

                    {/* Tuition Title and Status */}
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-blue-600">
                          Applied for
                        </p>

                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                          {application.tuitionTitle}
                        </h3>

                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                          {application.subject}
                        </p>
                      </div>

                      <StatusBadge status={application.status} />
                    </div>

                    {/* Student Information */}
                    <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                      <div className="mb-3 flex items-center gap-2">
                        <Users className="size-4 text-blue-600" />
                        <h4 className="font-bold text-slate-900 dark:text-white">
                          Student Information
                        </h4>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            Student Name
                          </p>
                          <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                            {application.studentName}
                          </p>
                        </div>

                        <div className="min-w-0">
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            Email Address
                          </p>
                          <p className="mt-1 flex items-center gap-2 break-all text-sm font-semibold text-slate-900 dark:text-white">
                            <Mail className="size-4 shrink-0 text-blue-600" />
                            {application.studentEmail}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            Phone Number
                          </p>
                          <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                            <Phone className="size-4 shrink-0 text-emerald-600" />
                            {application.studentPhone}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Tuition Details */}
                    <div className="grid gap-4 sm:grid-cols-2">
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
                    <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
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
                          Student Note
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">
                          {application.studentNote}
                        </p>
                      </div>
                    )}

                    {/* Accept / Reject Actions */}
                    {application.status === "pending" && (
                      <div className="flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end dark:border-slate-800">
                        <Button
                          type="button"
                          variant="outline"
                          disabled={isUpdating}
                          onClick={() =>
                            void handleStatusChange(
                              application._id,
                              "rejected",
                            )
                          }
                          className="gap-2 border-rose-200 text-rose-600 hover:bg-rose-50 hover:text-rose-700 dark:border-rose-900 dark:hover:bg-rose-950/40"
                        >
                          {isUpdating ? (
                            <LoaderCircle className="size-4 animate-spin" />
                          ) : (
                            <XCircle className="size-4" />
                          )}
                          Reject Application
                        </Button>

                        <Button
                          type="button"
                          disabled={isUpdating}
                          onClick={() =>
                            void handleStatusChange(
                              application._id,
                              "accepted",
                            )
                          }
                          className="gap-2 bg-emerald-600 text-white hover:bg-emerald-700"
                        >
                          {isUpdating ? (
                            <LoaderCircle className="size-4 animate-spin" />
                          ) : (
                            <CheckCircle2 className="size-4" />
                          )}
                          Accept Application
                        </Button>
                      </div>
                    )}

                  </CardContent>
                </Card>
              );
            })}
          </section>
        )}
      </div>
    </main>
  );
}
