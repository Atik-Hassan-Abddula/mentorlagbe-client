"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  GraduationCap,
  LoaderCircle,
  LogOut,
  UserRoundCheck,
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

export type DashboardRole = Extract<UserRole, "student" | "tutor">;

function isDashboardRole(role: UserRole | null): role is DashboardRole {
  return role === "student" || role === "tutor";
}

export function DashboardPlaceholder({ role }: { role: DashboardRole }) {
  const router = useRouter();
  const {
    user,
    role: currentRole,
    isAuthenticated,
    isLoading,
  } = useAuth();
  const { handleLogout, isLoggingOut } = useLogout();

  useEffect(() => {
    // Never redirect while the session/JWT restoration is still in flight.
    if (isLoading) {
      return;
    }

    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }

    // Role guard: already-correct users stay put; students/tutors on the wrong
    // placeholder are sent to their own dashboard; other roles go home.
    if (currentRole === role) {
      return;
    }

    if (isDashboardRole(currentRole)) {
      router.replace(getDashboardPathForRole(currentRole));
    } else {
      router.replace("/");
    }
  }, [currentRole, isAuthenticated, isLoading, role, router]);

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

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6">
      <Card className="w-full max-w-md rounded-2xl border-0 bg-white shadow-xl shadow-slate-900/[0.05] ring-1 ring-slate-200/80">
        <CardHeader className="items-center gap-3 text-center">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
            <RoleIcon className="size-6" aria-hidden="true" />
          </span>
          <CardTitle className="text-2xl font-semibold tracking-tight text-slate-900">
            <h1>Welcome to MentorLagbe!</h1>
          </CardTitle>
          <CardDescription className="text-sm leading-6 text-slate-600">
            Your {roleLabel.toLowerCase()} dashboard is ready.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-3 text-sm">
          <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
            <span className="text-slate-500">Account name</span>
            <span className="font-medium text-slate-900">{user.name}</span>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
            <span className="text-slate-500">Role</span>
            <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700 ring-1 ring-blue-100">
              {roleLabel}
            </span>
          </div>
        </CardContent>

        <CardFooter className="border-t border-slate-100 bg-slate-50/70 px-6 py-4">
          <Button
            type="button"
            variant="outline"
            disabled={isLoggingOut}
            onClick={() => {
              void handleLogout();
            }}
            className="h-10 w-full gap-2 border-slate-200 bg-white text-slate-700 hover:bg-red-50 hover:text-destructive"
          >
            {isLoggingOut ? (
              <>
                <LoaderCircle
                  className="size-4 animate-spin"
                  aria-hidden="true"
                />
                Signing out...
              </>
            ) : (
              <>
                <LogOut className="size-4" aria-hidden="true" />
                Sign Out
              </>
            )}
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}
