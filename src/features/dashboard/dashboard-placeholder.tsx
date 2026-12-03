
"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  LoaderCircle,
  PlusCircle,
  UserRoundCheck,
  Users,
  XCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { getDashboardPathForRole, useAuth, type UserRole } from "@/features/auth";
import { getMyTuitions } from "@/features/tuitions/api";
import type { Tuition } from "@/features/tuitions/types";

export type DashboardRole = Extract<UserRole, "student" | "tutor">;

function SummaryCard({
  title,
  count,
  icon: Icon,
  description,
  iconClass,
}: {
  title: string;
  count: number;
  icon: typeof BookOpen;
  description: string;
  iconClass: string;
}) {
  return (
    <Card className="rounded-2xl border-slate-200 bg-white shadow-sm transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-950/5 dark:border-slate-800 dark:bg-slate-900">
      <CardContent className="flex items-center justify-between gap-3 p-5">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {title}
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
            {count}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {description}
          </p>
        </div>

        <span className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${iconClass}`}>
          <Icon className="size-6" />
        </span>
      </CardContent>
    </Card>
  );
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

  const [tuitions, setTuitions] = useState<Tuition[]>([]);
  const [isFetching, setIsFetching] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }

    if (currentRole === role) return;

    if (currentRole === "student" || currentRole === "tutor") {
      router.replace(getDashboardPathForRole(currentRole));
    } else {
      router.replace("/");
    }
  }, [currentRole, isAuthenticated, isLoading, role, router]);

  const loadTuitions = useCallback(async () => {
    if (!token) return;

    setIsFetching(true);
    setError(null);

    try {
      const response = await getMyTuitions(token);
      setTuitions(response.data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not load your tuition posts. Please try again.",
      );
    } finally {
      setIsFetching(false);
    }
  }, [token]);

  useEffect(() => {
    if (!isLoading && isAuthenticated && currentRole === "tutor" && token) {
      void loadTuitions();
    }
  }, [currentRole, isAuthenticated, isLoading, token, loadTuitions]);

  if (isLoading || !isAuthenticated || !user || currentRole !== "tutor") {
    return (
      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <div
          className="flex flex-col items-center gap-3 text-center text-sm font-medium text-slate-600 dark:text-slate-400"
          role="status"
          aria-live="polite"
        >
          <LoaderCircle className="size-7 animate-spin text-blue-600" />
          <p>Preparing your dashboard...</p>
        </div>
      </main>
    );
  }

  const pendingCount = tuitions.filter(
    (tuition) => tuition.approvalStatus === "pending",
  ).length;

  const approvedCount = tuitions.filter(
    (tuition) => tuition.approvalStatus === "approved",
  ).length;

  const rejectedCount = tuitions.filter(
    (tuition) => tuition.approvalStatus === "rejected",
  ).length;

  return (
    <main className="flex-1 bg-slate-50 px-4 py-8 dark:bg-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">

        {/* Welcome */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 p-6 text-white shadow-lg sm:p-8">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-blue-100">
              <UserRoundCheck className="size-5" />
              Tutor Workspace
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Welcome back, {user.name}!
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
              Manage your tuition opportunities, connect with students, and
              grow your teaching journey with MentorLagbe.
            </p>

            <Button
              type="button"
              onClick={() => router.push("/dashboard/tutor/post-tuition")}
              className="mt-6 gap-2 bg-white text-blue-700 hover:bg-blue-50"
            >
              <PlusCircle className="size-4" />
              Post a New Tuition
            </Button>
          </div>

          <BookOpen className="absolute -bottom-8 -right-5 size-48 text-white/10 sm:size-64" />
        </section>

        {/* Tuition Statistics */}
        <section className="space-y-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Tuition Overview
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              A quick summary of your tuition listings.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300"
            >
              <span className="flex items-center gap-2">
                <AlertCircle className="size-4 shrink-0" />
                {error}
              </span>

              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => void loadTuitions()}
              >
                Try Again
              </Button>
            </div>
          )}

          {isFetching ? (
            <div className="flex min-h-40 items-center justify-center gap-3 text-sm text-slate-500">
              <LoaderCircle className="size-5 animate-spin text-blue-600" />
              Loading tuition statistics...
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SummaryCard
                title="Total Posts"
                count={tuitions.length}
                description="Your tuition listings"
                icon={BookOpen}
                iconClass="bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400"
              />

              <SummaryCard
                title="Pending"
                count={pendingCount}
                description="Waiting for review"
                icon={Clock3}
                iconClass="bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400"
              />

              <SummaryCard
                title="Approved"
                count={approvedCount}
                description="Approved tuition posts"
                icon={CheckCircle2}
                iconClass="bg-green-50 text-green-600 dark:bg-green-950 dark:text-green-400"
              />

              <SummaryCard
                title="Rejected"
                count={rejectedCount}
                description="Needs your attention"
                icon={XCircle}
                iconClass="bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400"
              />
            </div>
          )}
        </section>

        {/* Quick Actions */}
        <section className="space-y-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Quick Actions
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Access your important tutor tools.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <QuickAction
              icon={PlusCircle}
              title="Post a Tuition"
              description="Create a new tuition listing and submit it for approval."
              action="Create Tuition"
              onClick={() => router.push("/dashboard/tutor/post-tuition")}
            />

            <QuickAction
              icon={BookOpen}
              title="My Tuitions"
              description="Edit your tuition details and manage listing status."
              action="Manage Tuitions"
              onClick={() => router.push("/dashboard/tutor/my-tuitions")}
            />

            <QuickAction
              icon={Users}
              title="Applicants"
              description="Review student applications and respond to students."
              action="View Applicants"
              onClick={() => router.push("/dashboard/tutor/applicants")}
            />
          </div>
        </section>

        {/* Getting Started */}
        <Card className="rounded-2xl border-slate-200 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <CardHeader>
            <CardTitle className="text-xl text-slate-900 dark:text-white">
              Your Teaching Journey
            </CardTitle>
            <CardDescription>
              Follow these steps to manage your tuition opportunities.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="grid gap-5 md:grid-cols-3">
              <JourneyStep
                number="01"
                title="Create a Listing"
                description="Add your tuition details, subject, schedule and monthly fee."
              />

              <JourneyStep
                number="02"
                title="Get Approved"
                description="Wait for an admin to review and approve your tuition post."
              />

              <JourneyStep
                number="03"
                title="Connect with Students"
                description="Review applications and accept suitable students."
              />
            </div>

            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/dashboard/tutor/my-tuitions")}
              className="mt-6 gap-2"
            >
              Manage My Tuitions
              <ArrowRight className="size-4" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

function QuickAction({
  icon: Icon,
  title,
  description,
  action,
  onClick,
}: {
  icon: typeof BookOpen;
  title: string;
  description: string;
  action: string;
  onClick: () => void;
}) {
  return (
    <Card className="group rounded-2xl border-slate-200 shadow-sm transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-950/5 dark:border-slate-800 dark:bg-slate-900">
      <CardContent className="p-5">
        <span className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-950 dark:text-blue-400">
          <Icon className="size-5" />
        </span>

        <h3 className="mt-4 font-bold text-slate-900 dark:text-white">
          {title}
        </h3>

        <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500 dark:text-slate-400">
          {description}
        </p>

        <Button
          type="button"
          variant="outline"
          onClick={onClick}
          className="mt-4 w-full justify-between"
        >
          {action}
          <ArrowRight className="size-4" />
        </Button>
      </CardContent>
    </Card>
  );
}

function JourneyStep({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="space-y-2">
      <span className="text-sm font-extrabold tracking-widest text-blue-600 dark:text-blue-400">
        {number}
      </span>

      <h3 className="font-semibold text-slate-900 dark:text-white">
        {title}
      </h3>

      <p className="text-sm leading-6 text-slate-500 dark:text-slate-400">
        {description}
      </p>
    </div>
  );
}
