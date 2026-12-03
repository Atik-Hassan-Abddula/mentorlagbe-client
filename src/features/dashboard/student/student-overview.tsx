
"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  GraduationCap,
  Sparkles,
  XCircle,
} from "lucide-react";

import { useAuth } from "@/features/auth";
import { Card, CardContent } from "@/components/ui/card";

type StudentOverviewProps = {
  totalApplications: number;
  pendingApplications: number;
  acceptedApplications: number;
  rejectedApplications: number;
};

export function StudentOverview({
  totalApplications,
  pendingApplications,
  acceptedApplications,
  rejectedApplications,
}: StudentOverviewProps) {
  const { user } = useAuth();

  const plan = user?.plan ?? "free";
  const isPro = plan === "pro";

  const stats = [
    {
      title: "Total Applications",
      value: totalApplications,
      icon: BookOpen,
      color: "text-blue-600",
      bg: "bg-blue-100 dark:bg-blue-950/50",
    },
    {
      title: "Pending",
      value: pendingApplications,
      icon: Clock3,
      color: "text-amber-600",
      bg: "bg-amber-100 dark:bg-amber-950/50",
    },
    {
      title: "Accepted",
      value: acceptedApplications,
      icon: CheckCircle2,
      color: "text-emerald-600",
      bg: "bg-emerald-100 dark:bg-emerald-950/50",
    },
    {
      title: "Rejected",
      value: rejectedApplications,
      icon: XCircle,
      color: "text-rose-600",
      bg: "bg-rose-100 dark:bg-rose-950/50",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 p-6 text-white shadow-xl shadow-blue-600/10 sm:p-9">
        <div className="absolute -right-16 -top-20 size-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-10 size-52 rounded-full bg-cyan-300/10 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold">
              <Sparkles className="size-3.5" />
              Student Workspace
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Welcome back, {user?.name?.split(" ")[0] ?? "Student"}!
            </h1>

            <p className="mt-3 max-w-lg text-sm leading-6 text-blue-100 sm:text-base">
              Keep track of your tuition applications and find the right
              mentor to support your learning journey.
            </p>

            <Link
              href="/tuitions"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
            >
              Explore Tuitions
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="hidden size-28 shrink-0 items-center justify-center rounded-3xl border border-white/20 bg-white/10 backdrop-blur-sm sm:flex">
            <GraduationCap className="size-16 text-white" />
          </div>
        </div>
      </section>

      {/* Application Statistics */}
      <section>
        <div className="mb-5">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Application Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            A quick summary of your tuition applications.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <Card
                key={stat.title}
                className="rounded-2xl border-slate-200 shadow-sm transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-950/5 dark:border-slate-800"
              >
                <CardContent className="flex items-center justify-between p-5">
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                      {stat.title}
                    </p>
                    <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
                      {stat.value}
                    </p>
                  </div>

                  <div className={`flex size-12 items-center justify-center rounded-xl ${stat.bg}`}>
                    <Icon className={`size-6 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Membership Plan */}
      <section>
        <Card className="overflow-hidden rounded-2xl border-slate-200 shadow-sm dark:border-slate-800">
          <CardContent className="flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className={`flex size-14 shrink-0 items-center justify-center rounded-2xl ${
                isPro
                  ? "bg-amber-100 text-amber-600 dark:bg-amber-950/50"
                  : "bg-blue-100 text-blue-600 dark:bg-blue-950/50"
              }`}>
                <Sparkles className="size-7" />
              </div>

              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Your Membership
                </p>
                <h3 className="mt-1 text-xl font-extrabold capitalize text-slate-900 dark:text-white">
                  {plan} Student Plan
                </h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {isPro
                    ? "You are enjoying your Pro membership."
                    : "Upgrade to Pro for unlimited bookmarks."}
                </p>
              </div>
            </div>

            {!isPro && (
              <Link
                href="/pricing"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
              >
                Upgrade to Pro
                <ArrowRight className="size-4" />
              </Link>
            )}

            {isPro && (
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
                <CheckCircle2 className="size-4" />
                Active Plan
              </span>
            )}
          </CardContent>
        </Card>
      </section>

      {/* Quick Actions */}
      <section>
        <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">
          Quick Actions
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/tuitions"
            className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center gap-4">
              <div className="flex size-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-950/50">
                <BookOpen className="size-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">
                  Browse Tuitions
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Discover learning opportunities
                </p>
              </div>
            </div>
            <ArrowRight className="size-5 text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600" />
          </Link>

          <Link
            href="/dashboard/student/my-applications"
            className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center gap-4">
              <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950/50">
                <CheckCircle2 className="size-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">
                  My Applications
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Track your application status
                </p>
              </div>
            </div>
            <ArrowRight className="size-5 text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600" />
          </Link>
        </div>
      </section>
    </div>
  );
}
