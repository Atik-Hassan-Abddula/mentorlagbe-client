"use client";

import Link from "next/link";
import { ArrowRight, GraduationCap, LayoutDashboard, UserRoundCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getDashboardPathForRole, useAuth } from "@/features/auth";

export function HomeAuthActions() {
  const { user, role, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="mt-4 flex items-center justify-center gap-3" aria-hidden="true">
        <div className="h-10 w-36 animate-pulse rounded-lg bg-slate-100" />
        <div className="h-10 w-36 animate-pulse rounded-lg bg-slate-100" />
      </div>
    );
  }

  if (isAuthenticated && user) {
    const dashboardHref =
      role === "student" || role === "tutor"
        ? getDashboardPathForRole(role)
        : null;

    return (
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        {dashboardHref ? (
          <Button
            asChild
            className="h-10 gap-2 bg-blue-600 px-5 text-white hover:bg-blue-700"
          >
            <Link href={dashboardHref}>
              <LayoutDashboard className="size-4" aria-hidden="true" />
              Go to Dashboard
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        ) : null}
      </div>
    );
  }

  return (
    <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
      <Button
        asChild
        className="h-10 gap-2 bg-blue-600 px-5 text-white hover:bg-blue-700"
      >
        <Link href="/signup/student">
          <GraduationCap className="size-4" aria-hidden="true" />
          Student Signup
        </Link>
      </Button>
      <Button asChild variant="outline" className="h-10 gap-2 px-5">
        <Link href="/signup/tutor">
          <UserRoundCheck className="size-4 text-blue-600" aria-hidden="true" />
          Tutor Signup
        </Link>
      </Button>
      <Button asChild variant="ghost" className="h-10 px-4">
        <Link href="/login">Sign In</Link>
      </Button>
    </div>
  );
}
