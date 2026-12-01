"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  GraduationCap,
  LayoutDashboard,
  LoaderCircle,
  LogOut,
  Menu,
  ShieldCheck,
  UserCog,
  UserRoundCheck,
  X,
} from "lucide-react";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  href: string;
};

const PUBLIC_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Browse Tuitions", href: "/tuitions" },
  { label: "Pro Plans", href: "/pricing" },
  { label: "How It Works", href: "/#how-it-works" },
];

function formatRoleLabel(role: UserRole | null): string {
  if (role === "tutor") return "Tutor";
  if (role === "student") return "Student";
  if (role === "admin") return "Admin";
  return "Member";
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "M";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function isNavItemActive(
  itemHref: string,
  pathname: string,
  activeHash: string,
): boolean {
  if (itemHref === "/#how-it-works") {
    return pathname === "/" && activeHash === "#how-it-works";
  }

  if (itemHref === "/") {
    return pathname === "/" && activeHash !== "#how-it-works";
  }

  return pathname === itemHref || pathname.startsWith(`${itemHref}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const { user, role, isAuthenticated, isLoading } = useAuth();
  const { handleLogout, isLoggingOut } = useLogout();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");

  useEffect(() => {
    const syncHash = () => {
      setActiveHash(window.location.hash);
    };

    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => {
      window.removeEventListener("hashchange", syncHash);
    };
  }, [pathname]);

  const dashboardHref = role ? getDashboardPathForRole(role) : null;
  const roleLabel = formatRoleLabel(role);
  const initials = user ? getInitials(user.name) : "M";

  function handleNavSelect(href: string) {
    setMobileMenuOpen(false);
    setActiveHash(href.includes("#") ? "#how-it-works" : "");
  }

  async function onProfileSignOut(event: Event) {
    event.preventDefault();
    await handleLogout();
    setProfileMenuOpen(false);
  }

  async function onMobileSignOut() {
    await handleLogout();
    setMobileMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur transition-colors duration-200 supports-[backdrop-filter]:bg-white/85 dark:border-slate-800 dark:bg-slate-950/95 dark:supports-[backdrop-filter]:bg-slate-950/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <BrandMark />

        {/* Desktop public navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {PUBLIC_NAV_ITEMS.map((item) => {
            const active = isNavItemActive(item.href, pathname, activeHash);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => handleNavSelect(item.href)}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40",
                  active
                    ? "bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-slate-50",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop right controls */}
        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />

          {isLoading ? (
            <div
              aria-label="Checking session"
              role="status"
              className="flex items-center gap-2"
            >
              <div className="h-9 w-20 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800" />
              <div className="h-9 w-24 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800" />
            </div>
          ) : isAuthenticated && user ? (
            <>
              {dashboardHref ? (
                <Button
                  asChild
                  variant="ghost"
                  className="h-9 gap-1.5 whitespace-nowrap text-slate-700 hover:bg-blue-50 hover:text-blue-700 dark:text-slate-200 dark:hover:bg-blue-950/60 dark:hover:text-blue-300"
                >
                  <Link href={dashboardHref}>
                    <LayoutDashboard className="size-4" aria-hidden="true" />
                    Dashboard
                  </Link>
                </Button>
              ) : null}

              <DropdownMenu
                open={profileMenuOpen}
                onOpenChange={setProfileMenuOpen}
              >
                <DropdownMenuTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    aria-label="Open account menu"
                    className="h-9 gap-2 border-slate-200 bg-white px-2.5 text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                  >
                    <Avatar size="sm">
                      <AvatarImage
                        src={user.image ?? undefined}
                        alt={user.name}
                      />
                      <AvatarFallback className="bg-blue-50 text-[11px] font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                    <span className="max-w-28 truncate font-medium">
                      {user.name}
                    </span>
                    <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-700 dark:bg-blue-950/80 dark:text-blue-300">
                      {roleLabel}
                    </span>
                    <ChevronDown
                      className="size-3.5 text-slate-400"
                      aria-hidden="true"
                    />
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-60">
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex items-center gap-2.5 py-1">
                      <Avatar size="default">
                        <AvatarImage
                          src={user.image ?? undefined}
                          alt={user.name}
                        />
                        <AvatarFallback className="bg-blue-50 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                            {user.name}
                          </p>
                          <span className="shrink-0 rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-medium text-blue-700 dark:bg-blue-950/80 dark:text-blue-300">
                            {roleLabel}
                          </span>
                        </div>
                        <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </DropdownMenuLabel>

                  <DropdownMenuSeparator />

                  {dashboardHref ? (
                    <DropdownMenuItem asChild>
                      <Link href={dashboardHref} className="cursor-pointer">
                        {role === "admin" ? (
                          <ShieldCheck className="size-4" aria-hidden="true" />
                        ) : (
                          <LayoutDashboard
                            className="size-4"
                            aria-hidden="true"
                          />
                        )}
                        Dashboard
                      </Link>
                    </DropdownMenuItem>
                  ) : null}

                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/profile" className="cursor-pointer">
                      <UserCog className="size-4" aria-hidden="true" />
                      Update Profile
                    </Link>
                  </DropdownMenuItem>

                  <DropdownMenuSeparator />

                  <DropdownMenuItem
                    variant="destructive"
                    disabled={isLoggingOut}
                    onSelect={onProfileSignOut}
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
            </>
          ) : (
            <>
              <Button
                asChild
                variant="outline"
                className="h-9 whitespace-nowrap border-slate-200 bg-white px-3.5 text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-slate-50"
              >
                <Link href="/login">Sign In</Link>
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    type="button"
                    className="h-9 gap-1.5 whitespace-nowrap bg-blue-600 px-4 text-white shadow-xs hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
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
                      <GraduationCap
                        className="size-4 text-blue-600 dark:text-blue-400"
                        aria-hidden="true"
                      />
                      Student Signup
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/signup/tutor" className="cursor-pointer">
                      <UserRoundCheck
                        className="size-4 text-blue-600 dark:text-blue-400"
                        aria-hidden="true"
                      />
                      Tutor Signup
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          )}
        </div>

        {/* Mobile / tablet right controls */}
        <div className="flex items-center gap-1.5 lg:hidden">
          <ThemeToggle />

          {isLoading ? (
            <div
              aria-label="Checking session"
              role="status"
              className="size-9 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800"
            />
          ) : (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-site-nav"
              aria-label={
                mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="size-9 text-slate-700 dark:text-slate-200"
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

      {/* Responsive mobile / tablet menu */}
      {mobileMenuOpen && !isLoading ? (
        <nav
          id="mobile-site-nav"
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-950 lg:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {PUBLIC_NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item.href, pathname, activeHash);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => handleNavSelect(item.href)}
                  className={cn(
                    "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300"
                      : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/80",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="my-4 h-px bg-slate-200 dark:bg-slate-800" />

          {isAuthenticated && user ? (
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-3.5 py-2.5 dark:bg-slate-900">
                <Avatar size="default">
                  <AvatarImage
                    src={user.image ?? undefined}
                    alt={user.name}
                  />
                  <AvatarFallback className="bg-blue-50 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                    {user.name}
                  </p>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {user.email}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-950/80 dark:text-blue-300">
                  {roleLabel}
                </span>
              </div>

              {dashboardHref ? (
                <Button
                  asChild
                  variant="outline"
                  className="h-10 w-full justify-start gap-2 dark:border-slate-800"
                >
                  <Link
                    href={dashboardHref}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <LayoutDashboard
                      className="size-4 text-blue-600 dark:text-blue-400"
                      aria-hidden="true"
                    />
                    Dashboard
                  </Link>
                </Button>
              ) : null}

              <Button
                asChild
                variant="outline"
                className="h-10 w-full justify-start gap-2 dark:border-slate-800"
              >
                <Link
                  href="/dashboard/profile"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <UserCog
                    className="size-4 text-blue-600 dark:text-blue-400"
                    aria-hidden="true"
                  />
                  Update Profile
                </Link>
              </Button>

              <Button
                type="button"
                variant="destructive"
                disabled={isLoggingOut}
                onClick={() => {
                  void onMobileSignOut();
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
                className="h-10 w-full justify-center dark:border-slate-700"
              >
                <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                  Sign In
                </Link>
              </Button>
              <Button
                asChild
                className="h-10 w-full justify-center gap-2 bg-blue-600 text-white hover:bg-blue-700"
              >
                <Link
                  href="/signup/student"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <GraduationCap className="size-4" aria-hidden="true" />
                  Student Signup
                </Link>
              </Button>
              <Button
                asChild
                variant="secondary"
                className="h-10 w-full justify-center gap-2"
              >
                <Link
                  href="/signup/tutor"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <UserRoundCheck
                    className="size-4 text-blue-600 dark:text-blue-400"
                    aria-hidden="true"
                  />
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
