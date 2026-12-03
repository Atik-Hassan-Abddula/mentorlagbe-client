
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  ShieldCheck,
  Users,
  Wallet,
  X,
  UserRound,
  ClipboardList,
  PlusCircle,
} from "lucide-react";

import { ThemeToggle } from "@/components/shared/theme-toggle";
import { useAuth, useLogout } from "@/features/auth";

type DashboardRole = "student" | "tutor" | "admin";

const navigation = {
  student: [
    { label: "Overview", href: "/dashboard/student", icon: LayoutDashboard },
    { label: "My Applications", href: "/dashboard/student/my-applications", icon: ClipboardList },
    { label: "Update Profile", href: "/dashboard/profile", icon: UserRound },
  ],
  tutor: [
    { label: "Overview", href: "/dashboard/tutor", icon: LayoutDashboard },
    { label: "Post a Tuition", href: "/dashboard/tutor/post-tuition", icon: PlusCircle },
    { label: "My Tuitions", href: "/dashboard/tutor/my-tuitions", icon: BookOpen },
    { label: "Applicants", href: "/dashboard/tutor/applicants", icon: Users },
    { label: "Update Profile", href: "/dashboard/profile", icon: UserRound },
  ],
  admin: [
    { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
    { label: "User Management", href: "/dashboard/admin/users", icon: Users },
    { label: "Tuition Approval", href: "/dashboard/admin/tuitions", icon: BookOpen },
    { label: "Transactions", href: "/dashboard/admin/transactions", icon: Wallet },
    { label: "Update Profile", href: "/dashboard/profile", icon: Settings },
  ],
};

export function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { user, role, isLoading, isAuthenticated } = useAuth();
  const { handleLogout, isLoggingOut } = useLogout();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentRole = role as DashboardRole | null;

  const menuItems = currentRole
    ? navigation[currentRole]
    : [];

  const currentPage =
    menuItems.find((item) => item.href === pathname) ??
    menuItems.find((item) => pathname.startsWith(item.href + "/"));

  const roleLabel =
    currentRole === "admin"
      ? "Administrator"
      : currentRole === "tutor"
        ? "Tutor Account"
        : "Student Account";

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "ML";

  return (
    <div className="flex min-h-svh bg-slate-50 dark:bg-slate-950">
      {/* Mobile backdrop */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[min(18rem,85vw)] flex-col border-r border-slate-200 bg-white shadow-2xl shadow-slate-950/10 transition-[transform,width] duration-300 dark:border-slate-800 dark:bg-slate-900 lg:sticky lg:top-0 lg:h-svh lg:shadow-none ${
          mobileOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        } ${collapsed ? "lg:w-20" : "lg:w-72"}`}
      >
        {/* Brand */}
        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-5 dark:border-slate-800">
          <Link
            href="/"
            className={`flex items-center gap-3 overflow-hidden ${
              collapsed ? "lg:justify-center" : ""
            }`}
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
              <GraduationCap className="size-6" />
            </span>

            <span className={collapsed ? "lg:hidden" : ""}>
              <span className="block text-lg font-extrabold text-slate-900 dark:text-white">
                Mentor<span className="text-blue-600">Lagbe</span>
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                Dashboard
              </span>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Role information */}
        <div className="mx-4 mt-5 rounded-xl bg-blue-50 p-3 dark:bg-blue-950/40">
          <div className="flex items-center gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
              {currentRole === "admin" ? (
                <ShieldCheck className="size-5" />
              ) : currentRole === "tutor" ? (
                <BookOpen className="size-5" />
              ) : (
                <GraduationCap className="size-5" />
              )}
            </span>

            <div className={collapsed ? "lg:hidden" : ""}>
              <p className="text-xs font-semibold text-blue-700 dark:text-blue-300">
                Workspace
              </p>
              <p className="text-sm font-bold text-slate-800 dark:text-white">
                {roleLabel}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 overflow-y-auto overscroll-contain px-4 py-6">
          <p
            className={`mb-3 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 ${
              collapsed ? "lg:hidden" : ""
            }`}
          >
            Main Menu
          </p>

          {menuItems.map((item) => {
            const Icon = item.icon;

            const isActive =
              pathname === item.href ||
              (item.href !== `/dashboard/${currentRole}` &&
                pathname.startsWith(item.href + "/"));

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                title={collapsed ? item.label : undefined}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                    : "text-slate-600 hover:bg-slate-100 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-800"
                } ${collapsed ? "lg:justify-center" : ""}`}
              >
                <Icon className="size-5 shrink-0" />
                <span className={collapsed ? "lg:hidden" : ""}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Collapse button */}
        <div className="hidden border-t border-slate-100 p-4 dark:border-slate-800 lg:block">
          <button
            type="button"
            onClick={() => setCollapsed((previous) => !previous)}
            className="flex w-full items-center justify-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-500 transition hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {collapsed ? (
              <ChevronRight className="size-5" />
            ) : (
              <>
                <ChevronLeft className="size-5" />
                Collapse Sidebar
              </>
            )}
          </button>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/90 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="shrink-0 rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="size-5" />
            </button>

            <div className="min-w-0">
              <p className="hidden truncate text-xs font-medium text-slate-400 sm:block">
                MentorLagbe / Dashboard
              </p>
              <h1 className="truncate text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                {currentPage?.label ?? "Dashboard"}
              </h1>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <ThemeToggle />

            {isLoading ? (
              <span className="text-sm text-slate-400">Loading...</span>
            ) : isAuthenticated && user ? (
              <>
                <div className="hidden text-right sm:block">
                  <p className="max-w-40 truncate text-sm font-bold text-slate-800 dark:text-white">
                    {user.name}
                  </p>
                  <p className="max-w-40 truncate text-xs text-slate-500">
                    {user.email}
                  </p>
                </div>

                <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-blue-100 bg-blue-100 text-sm font-bold text-blue-700 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-300">
                  {user.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={user.image}
                      alt={user.name}
                      className="size-full object-cover"
                    />
                  ) : (
                    initials
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => void handleLogout()}
                  disabled={isLoggingOut}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 px-2 py-2 text-sm font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-50 dark:border-slate-700 dark:text-slate-300 dark:hover:border-red-900 dark:hover:bg-red-950/30 dark:hover:text-red-300 sm:px-3"
                >
                  <LogOut className="size-4" />
                  <span className="hidden sm:inline">
                    {isLoggingOut ? "Signing out..." : "Logout"}
                  </span>
                </button>
              </>
            ) : null}
          </div>
        </header>

        {/* Page content */}
        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
}
