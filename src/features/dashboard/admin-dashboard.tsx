
"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  CheckCircle2,
  Clock3,
  GraduationCap,
  LoaderCircle,
  LogOut,
  Mail,
  MapPin,
  RefreshCw,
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

import { useAuth, useLogout } from "@/features/auth";

import {
  getPendingTuitions,
  updateTuitionApproval,
} from "@/features/tuitions/api";

import type { Tuition } from "@/features/tuitions/types";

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

export function AdminDashboard() {
  const router = useRouter();

  const {
    user,
    role,
    token,
    isAuthenticated,
    isLoading,
  } = useAuth();

  const { handleLogout, isLoggingOut } = useLogout();

  const [tuitions, setTuitions] = useState<Tuition[]>([]);
  const [isFetching, setIsFetching] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [processingId, setProcessingId] = useState<string | null>(null);

  // Debug authentication state without exposing the actual token.
  useEffect(() => {
    console.log("Admin Auth Debug:", {
      isAuthenticated,
      role,
      isLoading,
      hasToken: Boolean(token),
      tokenLength: token?.length ?? 0,
    });
  }, [isAuthenticated, role, isLoading, token]);

  // Protect the Admin Dashboard.
  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }

    if (role === "student") {
      router.replace("/dashboard/student");
      return;
    }

    if (role === "tutor") {
      router.replace("/dashboard/tutor");
      return;
    }

    if (role !== "admin") {
      router.replace("/");
    }
  }, [isAuthenticated, isLoading, role, router]);

  // Load pending tuition posts.
  const loadTuitions = useCallback(async () => {
    console.log("Admin Tuition Debug: loadTuitions() started.", {
      hasToken: Boolean(token),
    });

    if (!token) {
      console.error("Admin Tuition Debug: Token is missing.");

      setError("Authentication token is missing. Please sign in again.");
      setIsFetching(false);
      return;
    }

    setIsFetching(true);
    setError(null);

    try {
      console.log("Admin Tuition Debug: Calling pending tuition API.");

      const response = await getPendingTuitions(token);

      console.log("Admin Tuition API Success:", {
        success: response.success,
        results: response.results,
        dataLength: response.data?.length ?? 0,
      });

      setTuitions(response.data);
    } catch (err) {
      console.error("Admin Tuition API Error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Could not load pending tuitions. Please try again.",
      );
    } finally {
      setIsFetching(false);
    }
  }, [token]);

  // Trigger pending tuition API after admin authentication is ready.
  useEffect(() => {
    console.log("Admin Tuition Effect Debug:", {
      isAuthenticated,
      role,
      isLoading,
      hasToken: Boolean(token),
    });

    if (isLoading) {
      console.log("Admin Tuition Debug: Still loading authentication.");
      return;
    }

    if (isAuthenticated && role === "admin") {
      if (token) {
        console.log("Admin Tuition Debug: Calling loadTuitions().");
        void loadTuitions();
      } else {
        console.error("Admin Tuition Debug: Token is missing.");

        setError("Authentication token is missing. Please sign in again.");
        setIsFetching(false);
      }
    } else {
      console.warn("Admin Tuition Debug: Admin access condition not met.");
    }
  }, [isAuthenticated, isLoading, role, token, loadTuitions]);

  // Approve or reject a tuition post.
  const handleApproval = async (
    tuitionId: string,
    status: "approved" | "rejected",
  ) => {
    if (!token) {
      setActionError("Authentication token is missing. Please sign in again.");
      return;
    }

    setProcessingId(tuitionId);
    setActionError(null);

    try {
      await updateTuitionApproval(tuitionId, { status }, token);

      setTuitions((previous) =>
        previous.filter((tuition) => tuition._id !== tuitionId),
      );
    } catch (err) {
      setActionError(
        err instanceof Error
          ? err.message
          : "Could not update tuition approval status.",
      );
    } finally {
      setProcessingId(null);
    }
  };

  if (
    isLoading ||
    !isAuthenticated ||
    !user ||
    role !== "admin"
  ) {
    return (
      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <div
          className="flex flex-col items-center gap-3 text-center text-sm font-medium text-slate-600 dark:text-slate-400"
          role="status"
          aria-live="polite"
        >
          <LoaderCircle className="size-6 animate-spin text-blue-600" />
          <p>Checking admin access...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-slate-50 px-4 py-10 dark:bg-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 flex items-center gap-2 text-blue-600">
              <GraduationCap className="size-5" />
              <span className="text-sm font-semibold">
                Admin Dashboard
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Welcome, {user.name}!
            </h1>

            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Review tuition posts and manage platform approvals.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            disabled={isLoggingOut}
            onClick={() => void handleLogout()}
            className="gap-2 self-start border-slate-200 bg-white text-slate-700 hover:bg-red-50 hover:text-destructive dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-red-950/40 dark:hover:text-red-300 sm:self-auto"
          >
            {isLoggingOut ? (
              <LoaderCircle className="size-4 animate-spin" />
            ) : (
              <LogOut className="size-4" />
            )}
            {isLoggingOut ? "Signing out..." : "Sign Out"}
          </Button>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <SummaryCard
            title="Pending Tuitions"
            count={tuitions.length}
            icon={Clock3}
          />

          <SummaryCard
            title="Awaiting Review"
            count={tuitions.length}
            icon={BookOpen}
          />
        </section>

        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Tuition Approval Requests
              </h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Review tutor submissions before publishing them.
              </p>
            </div>

            <Button
              type="button"
              variant="outline"
              disabled={isFetching}
              onClick={() => void loadTuitions()}
              className="gap-2"
            >
              <RefreshCw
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
              Loading pending tuitions...
            </div>
          ) : error ? (
            <Card className="rounded-2xl border-red-200">
              <CardContent className="space-y-4 py-8 text-center">
                <p className="text-sm text-red-600">{error}</p>
                <Button onClick={() => void loadTuitions()}>
                  Try Again
                </Button>
              </CardContent>
            </Card>
          ) : tuitions.length === 0 ? (
            <Card className="rounded-2xl border-dashed shadow-none">
              <CardContent className="flex flex-col items-center py-14 text-center">
                <span className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-green-50 text-green-600">
                  <CheckCircle2 className="size-7" />
                </span>

                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  All Caught Up!
                </h3>

                <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">
                  There are no pending tuition requests to review right now.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-5 lg:grid-cols-2">
              {tuitions.map((tuition) => (
                <Card
                  key={tuition._id}
                  className="rounded-2xl border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <CardHeader className="gap-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <CardTitle className="text-lg font-semibold text-slate-900 dark:text-white">
                          {tuition.title}
                        </CardTitle>

                        <CardDescription className="mt-1">
                          {tuition.subject} · {tuition.classLevel}
                        </CardDescription>
                      </div>

                      <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
                        Pending
                      </span>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <InfoItem
                        label="Monthly Fee"
                        value={`৳${tuition.monthlyFee.toLocaleString("en-BD")}`}
                      />

                      <InfoItem
                        label="Days Per Week"
                        value={`${tuition.daysPerWeek} days`}
                      />

                      <InfoItem
                        label="Class Mode"
                        value={tuition.mode}
                      />

                      <InfoItem
                        label="Posted On"
                        value={formatDate(tuition.createdAt)}
                      />
                    </div>

                    <div className="space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                        Tutor Information
                      </p>

                      <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                        {tuition.tutorName}
                      </p>

                      <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                        <Mail className="size-4 shrink-0 text-slate-400" />
                        <span className="break-all">
                          {tuition.tutorEmail}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                        <MapPin className="size-4 shrink-0 text-slate-400" />
                        {tuition.location || "Location not specified"}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Description
                      </p>

                      <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
                        {tuition.description}
                      </p>
                    </div>
                  </CardContent>

                  <CardFooter className="flex flex-wrap gap-3 border-t border-slate-100 bg-slate-50/70 px-6 py-4 dark:border-slate-800 dark:bg-slate-800/40">
                    <Button
                      type="button"
                      disabled={processingId !== null}
                      onClick={() =>
                        void handleApproval(tuition._id, "approved")
                      }
                      className="flex-1 gap-2 bg-green-600 text-white hover:bg-green-700"
                    >
                      {processingId === tuition._id ? (
                        <LoaderCircle className="size-4 animate-spin" />
                      ) : (
                        <CheckCircle2 className="size-4" />
                      )}
                      Approve
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      disabled={processingId !== null}
                      onClick={() =>
                        void handleApproval(tuition._id, "rejected")
                      }
                      className="flex-1 gap-2 border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
                    >
                      {processingId === tuition._id ? (
                        <LoaderCircle className="size-4 animate-spin" />
                      ) : (
                        <XCircle className="size-4" />
                      )}
                      Reject
                    </Button>
                  </CardFooter>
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
    <Card className="rounded-2xl border-slate-200 shadow-sm transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-950/5 dark:border-slate-800 dark:bg-slate-900">
      <CardContent className="flex items-center justify-between gap-3 p-5">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {title}
          </p>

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

function InfoItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
      <p className="text-xs text-slate-500 dark:text-slate-400">
        {label}
      </p>

      <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
        {value}
      </p>
    </div>
  );
}
