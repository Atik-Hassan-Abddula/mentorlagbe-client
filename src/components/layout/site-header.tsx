"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  GraduationCap,
  LayoutDashboard,
  LoaderCircle,
  LogOut,
  Menu,
  UserRound,
  UserRoundCheck,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  getDashboardPathForRole,
  useAuth,
  useLogout,
  type UserRole,
} from "@/features/auth";
import { BrandMark } from "@/features/auth/components/brand-mark";

function formatRoleLabel(role: UserRole | null): string {
  if (role === "tutor") return "Tutor";
  if (role === "student") return "Student";
  if (role === "admin") return "Admin";
  return "Member";
}

function hasDashboardRoute(role: UserRole | null): role is "student" | "tutor" {
  return role === "student" || role === "tutor";
}

export function SiteHeader() {
  const { user, role, isAuthenticated, isLoading } = useAuth();
  const { handleLogout, isLoggingOut } = useLogout();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const dashboardHref = hasDashboardRoute(role)
    ? getDashboardPathForRole(role)
    : null;
  const roleLabel = formatRoleLabel(role);

  function closeMobileMenu() {
    setMobileMenuOpen(false);
  }

  async function onSignOutClick() {
    closeMobileMenu();
    await handleLogout();
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <BrandMark />

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-3 md:flex"
        >
          {isLoading ? (
            <div
              aria-label="Checking session"
              role="status"
              className="flex items-center gap-2"
            >
              <div className="h-9 w-24 animate-pulse rounded-lg bg-slate-100" />
              <div className="h-9 w-28 animate-pulse rounded-lg bg-slate-100" />
            </div>
          ) : isAuthenticated && user ? (
            <>
              {dashboardHref ? (
                <Button
                  asChild
                  variant="ghost"
                  className="h-9 gap-2 text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                >
                  <Link href={dashboardHref}>
                    <LayoutDashboard className="size-4" aria-hidden="true" />
                    Dashboard
                  </Link>
                </Button>
              ) : null}

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    className="h-9 gap-2 border-slate-200 bg-white px-3 text-slate-800 hover:bg-slate-50"
                  >
                    <span className="flex size-6 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                      <UserRound className="size-3.5" aria-hidden="true" />
                    </span>
                    <span className="max-w-36 truncate font-medium">
                      {user.name}
                    </span>
                    <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-700">
                      {roleLabel}
                    </span>
                    <ChevronDown
                      className="size-3.5 text-slate-400"
                      aria-hidden="true"
                    />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1 py-0.5">
                      <p className="truncate text-sm font-medium text-slate-900">
                        {user.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {dashboardHref ? (
                    <DropdownMenuItem asChild>
                      <Link href={dashboardHref} className="cursor-pointer">
                        <LayoutDashboard className="size-4" aria-hidden="true" />
                        {roleLabel} Dashboard
                      </Link>
                    </DropdownMenuItem>
                  ) : null}
                  <DropdownMenuItem
                    variant="destructive"
                    disabled={isLoggingOut}
                    onSelect={() => {
                      void onSignOutClick();
                    }}
                    className="cursor-pointer"
                  >
                    {isLoggingOut ? (
                      <LoaderCircle
                        className="size-4 animate-spin"
                        aria-hidden="true"
                      />
                    ) : (
                      <LogOut className="size-4" aria-hidden="true" />
                    )}
                    {isLoggingOut ? "Signing out..." : "Sign Out"}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Button
                type="button"
                variant="ghost"
                disabled={isLoggingOut}
                onClick={() => {
                  void onSignOutClick();
                }}
                className="h-9 gap-1.5 text-slate-600 hover:bg-red-50 hover:text-destructive"
              >
                {isLoggingOut ? (
                  <LoaderCircle
                    className="size-4 animate-spin"
                    aria-hidden="true"
                  />
                ) : (
                  <LogOut className="size-4" aria-hidden="true" />
                )}
                <span>Sign Out</span>
              </Button>
            </>
          ) : (
            <>
              <Button
                asChild
                variant="ghost"
                className="h-9 px-3.5 text-slate-700 hover:bg-slate-100 hover:text-slate-900"
              >
                <Link href="/login">Sign In</Link>
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    type="button"
                    className="h-9 gap-1.5 bg-blue-600 px-4 text-white shadow-xs hover:bg-blue-700"
                  >
                    Sign Up
                    <ChevronDown className="size-4" aria-hidden="true" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52">
                  <DropdownMenuLabel>Create an account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/signup/student" className="cursor-pointer">
                      <GraduationCap className="size-4 text-blue-600" aria-hidden="true" />
                      Student Signup
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/signup/tutor" className="cursor-pointer">
                      <UserRoundCheck className="size-4 text-blue-600" aria-hidden="true" />
                      Tutor Signup
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          )}
        </nav>

        {/* Mobile menu trigger */}
        <div className="flex items-center md:hidden">
          {isLoading ? (
            <div
              aria-label="Checking session"
              role="status"
              className="h-9 w-9 animate-pulse rounded-lg bg-slate-100"
            />
          ) : (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-auth-nav"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="size-9 text-slate-700"
            >
              {mobileMenuOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </Button>
          )}
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && !isLoading ? (
        <nav
          id="mobile-auth-nav"
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 py-4 md:hidden"
        >
          {isAuthenticated && user ? (
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-900">
                    {user.name}
                  </p>
                  <p className="truncate text-xs text-slate-500">
                    {user.email}
                  </p>
                </div>
                <span className="ml-2 shrink-0 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                  {roleLabel}
                </span>
              </div>

              {dashboardHref ? (
                <Button
                  asChild
                  variant="outline"
                  className="h-10 w-full justify-start gap-2"
                >
                  <Link href={dashboardHref} onClick={closeMobileMenu}>
                    <LayoutDashboard className="size-4 text-blue-600" aria-hidden="true" />
                    {roleLabel} Dashboard
                  </Link>
                </Button>
              ) : null}

              <Button
                type="button"
                variant="destructive"
                disabled={isLoggingOut}
                onClick={() => {
                  void onSignOutClick();
                }}
                className="h-10 w-full justify-start gap-2"
              >
                {isLoggingOut ? (
                  <LoaderCircle
                    className="size-4 animate-spin"
                    aria-hidden="true"
                  />
                ) : (
                  <LogOut className="size-4" aria-hidden="true" />
                )}
                {isLoggingOut ? "Signing out..." : "Sign Out"}
              </Button>
            </div>
          ) : (
            <div className="flex flex-col gap-2.5">
              <Button
                asChild
                variant="outline"
                className="h-10 w-full justify-center"
              >
                <Link href="/login" onClick={closeMobileMenu}>
                  Sign In
                </Link>
              </Button>
              <Button
                asChild
                className="h-10 w-full justify-center gap-2 bg-blue-600 text-white hover:bg-blue-700"
              >
                <Link href="/signup/student" onClick={closeMobileMenu}>
                  <GraduationCap className="size-4" aria-hidden="true" />
                  Student Signup
                </Link>
              </Button>
              <Button
                asChild
                variant="secondary"
                className="h-10 w-full justify-center gap-2"
              >
                <Link href="/signup/tutor" onClick={closeMobileMenu}>
                  <UserRoundCheck className="size-4 text-blue-600" aria-hidden="true" />
                  Tutor Signup
                </Link>
              </Button>
            </div>
          )}
        </nav>
      ) : null}
    </header>
  );
}
