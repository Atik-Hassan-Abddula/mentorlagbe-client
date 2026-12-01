"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  GraduationCap,
  LoaderCircle,
  LogOut,
  Mail,
  Phone,
  UserRoundCheck,
  XCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  getDashboardPathForRole,
  useAuth,
  useLogout,
  type UserRole,
} from "@/features/auth";

import {
  getApplications,
  updateApplicationStatus,
} from "@/features/applications/api";

import type {
  ApplicationStatus,
  TuitionApplication,
} from "@/features/applications/types";

export type DashboardRole = Extract<UserRole, "student" | "tutor">;

function isDashboardRole(role: UserRole | null): role is DashboardRole {
  return role === "student" || role === "tutor";
}

function getStatusStyle(status: ApplicationStatus) {
  switch (status) {
    case "accepted":
      return "bg-green-50 text-green-700 ring-green-200";
    case "rejected":
      return "bg-red-50 text-red-700 ring-red-200";
    default:
      return "bg-amber-50 text-amber-700 ring-amber-200";
  }
}

function formatDate(date: string) {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function DashboardPlaceholder({ role }: { role: DashboardRole }) {
  const router = useRouter();

  const {
    user,
    role: currentRole,
    token,
    isAuthenticated,
    isLoading,
  } = useAuth();

  const { handleLogout, isLoggingOut } = useLogout();

  const [applications, setApplications] = useState<TuitionApplication[]>([]);
  const [isFetching, setIsFetching] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [processingId, setProcessingId] = useState<string | null>(null);

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }

    if (currentRole === role) return;

    if (isDashboardRole(currentRole)) {
      router.replace(getDashboardPathForRole(currentRole));
    } else {
      router.replace("/");
    }
  }, [currentRole, isAuthenticated, isLoading, role, router]);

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
          : "Could not load applications. Please try again.",
      );
    } finally {
      setIsFetching(false);
    }
  }, [token]);

  useEffect(() => {
    if (!isLoading && isAuthenticated && currentRole === role && token) {
      void loadApplications();
    }
  }, [currentRole, isAuthenticated, isLoading, role, token, loadApplications]);

  const handleApplicationStatus = async (
    applicationId: string,
    status: "accepted" | "rejected",
  ) => {
    if (!token) return;

    setProcessingId(applicationId);
    setActionError(null);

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
      setActionError(
        err instanceof Error
          ? err.message
          : "Could not update application status.",
      );
    } finally {
      setProcessingId(null);
    }
  };

  if (isLoading || !isAuthenticated || user === null || currentRole !== role) {
    return (
      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <div
          className="flex flex-col items-center gap-3 text-center text-sm font-medium text-slate-600"
          role="status"
          aria-live="polite"
        >
          <LoaderCircle
            className="size-6 animate-spin text-blue-600"
            aria-hidden="true"
          />
          <p>Checking your session...</p>
        </div>
      </main>
    );
  }

  const roleLabel = role === "tutor" ? "Tutor" : "Student";
  const RoleIcon = role === "tutor" ? UserRoundCheck : GraduationCap;

  const pendingCount = applications.filter(
    (application) => application.status === "pending",
  ).length;

  const acceptedCount = applications.filter(
    (application) => application.status === "accepted",
  ).length;

  const rejectedCount = applications.filter(
    (application) => application.status === "rejected",
  ).length;

  return (
    <main className="flex-1 bg-slate-50 px-4 py-10 dark:bg-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 flex items-center gap-2 text-blue-600">
              <RoleIcon className="size-5" />
              <span className="text-sm font-semibold">{roleLabel} Dashboard</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Welcome, {user.name}!
            </h1>

            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {role === "student"
                ? "Track your tuition applications and their current status."
                : "Manage student applications for your tuition listings."}
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            disabled={isLoggingOut}
            onClick={() => void handleLogout()}
            className="gap-2 self-start border-slate-200 bg-white text-slate-700 hover:bg-red-50 hover:text-destructive sm:self-auto"
          >
            {isLoggingOut ? (
              <LoaderCircle className="size-4 animate-spin" />
            ) : (
              <LogOut className="size-4" />
            )}
            {isLoggingOut ? "Signing out..." : "Sign Out"}
          </Button>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SummaryCard
            title="Total Applications"
            count={applications.length}
            icon={BookOpen}
          />
          <SummaryCard
            title="Pending"
            count={pendingCount}
            icon={Clock3}
          />
          <SummaryCard
            title="Accepted"
            count={acceptedCount}
            icon={CheckCircle2}
          />
          <SummaryCard
            title="Rejected"
            count={rejectedCount}
            icon={XCircle}
          />
        </section>

        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                {role === "student"
                  ? "My Applications"
                  : "Student Applications"}
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {role === "student"
                  ? "All tuition applications submitted by you."
                  : "Review and respond to your students."}
              </p>
            </div>

            <Button
              type="button"
              variant="outline"
              disabled={isFetching}
              onClick={() => void loadApplications()}
              className="gap-2"
            >
              <LoaderCircle
                className={`size-4 ${isFetching ? "animate-spin" : ""}`}
              />
              Refresh
            </Button>
          </div>

          {actionError && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {actionError}
            </div>
          )}

          {isFetching ? (
            <div className="flex min-h-48 items-center justify-center gap-3 text-sm text-slate-500">
              <LoaderCircle className="size-5 animate-spin text-blue-600" />
              Loading applications...
            </div>
          ) : error ? (
            <Card className="rounded-2xl border-red-200">
              <CardContent className="space-y-4 py-8 text-center">
                <p className="text-sm text-red-600">{error}</p>
                <Button onClick={() => void loadApplications()}>
                  Try Again
                </Button>
              </CardContent>
            </Card>
          ) : applications.length === 0 ? (
            <Card className="rounded-2xl border-dashed shadow-none">
              <CardContent className="flex flex-col items-center py-14 text-center">
                <span className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <BookOpen className="size-7" />
                </span>

                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  No Applications Found
                </h3>

                <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">
                  {role === "student"
                    ? "You have not applied for any tuition yet."
                    : "You have not received any student applications yet."}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-5 lg:grid-cols-2">
              {applications.map((application) => (
                <Card
                  key={application._id}
                  className="overflow-hidden rounded-2xl border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <CardHeader className="gap-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <CardTitle className="text-lg font-semibold text-slate-900 dark:text-white">
                          {application.tuitionTitle}
                        </CardTitle>
                        <CardDescription className="mt-1">
                          {application.subject}
                        </CardDescription>
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ${getStatusStyle(application.status)}`}
                      >
                        {application.status}
                      </span>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <InfoItem
                        label="Monthly Fee"
                        value={`৳${application.monthlyFee.toLocaleString("en-BD")}`}
                      />
                      <InfoItem
                        label="Applied On"
                        value={formatDate(application.appliedAt)}
                      />
                    </div>

                    <div className="space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                      {role === "student" ? (
                        <>
                          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                            Tutor Information
                          </p>
                          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                            <Mail className="size-4 shrink-0 text-slate-400" />
                            <span className="break-all">
                              {application.tutorEmail}
                            </span>
                          </div>
                        </>
                      ) : (
                        <>
                          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                            Student Information
                          </p>
                          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                            {application.studentName}
                          </p>
                          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                            <Mail className="size-4 shrink-0 text-slate-400" />
                            <span className="break-all">
                              {application.studentEmail}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                            <Phone className="size-4 shrink-0 text-slate-400" />
                            {application.studentPhone}
                          </div>
                        </>
                      )}
                    </div>

                    <div className="space-y-2 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
                      <p className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                        <CalendarDays className="size-4" />
                        Preferred Schedule
                      </p>
                      <p className="text-sm text-slate-700 dark:text-slate-200">
                        {application.preferredSchedule}
                      </p>
                    </div>

                    {application.studentNote && (
                      <div className="space-y-1">
                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          Student Note
                        </p>
                        <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
                          {application.studentNote}
                        </p>
                      </div>
                    )}
                  </CardContent>

                  {role === "tutor" && (
                    <CardFooter className="flex flex-wrap gap-3 border-t border-slate-100 bg-slate-50/70 px-6 py-4 dark:border-slate-800 dark:bg-slate-800/40">
                      <Button
                        type="button"
                        disabled={
                          processingId !== null ||
                          application.status === "accepted"
                        }
                        onClick={() =>
                          void handleApplicationStatus(
                            application._id,
                            "accepted",
                          )
                        }
                        className="flex-1 gap-2 bg-green-600 text-white hover:bg-green-700"
                      >
                        {processingId === application._id ? (
                          <LoaderCircle className="size-4 animate-spin" />
                        ) : (
                          <CheckCircle2 className="size-4" />
                        )}
                        Accept
                      </Button>

                      <Button
                        type="button"
                        variant="outline"
                        disabled={
                          processingId !== null ||
                          application.status === "rejected"
                        }
                        onClick={() =>
                          void handleApplicationStatus(
                            application._id,
                            "rejected",
                          )
                        }
                        className="flex-1 gap-2 border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
                      >
                        <XCircle className="size-4" />
                        Reject
                      </Button>
                    </CardFooter>
                  )}
                </Card>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function SummaryCard({
  title,
  count,
  icon: Icon,
}: {
  title: string;
  count: number;
  icon: typeof BookOpen;
}) {
  return (
    <Card className="rounded-2xl border-slate-200 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <CardContent className="flex items-center justify-between gap-3 p-5">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
            {count}
          </p>
        </div>
        <span className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
          <Icon className="size-5" />
        </span>
      </CardContent>
    </Card>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
      <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
        {value}
      </p>
    </div>
  );
}
