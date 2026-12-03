import Link from "next/link";
import { cn } from "@/lib/utils";
import { SIGNUP_ROLES, type SignupRole } from "../signup-config";

const ROLES: SignupRole[] = ["student", "tutor"];

export function RoleSwitch({ activeRole }: { activeRole: SignupRole }) {
  return (
    <nav
      aria-label="Choose account type"
      className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800"
    >
      {ROLES.map((role) => {
        const config = SIGNUP_ROLES[role];
        const Icon = config.icon;
        const isActive = role === activeRole;

        return (
          <Link
            key={role}
            href={`/signup/${role}`}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "flex h-10 items-center justify-center gap-2 rounded-lg text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-primary/40",
              isActive
                ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-950 dark:text-slate-100 dark:ring-slate-700"
                : "text-slate-600 hover:bg-white/60 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900/60 dark:hover:text-slate-100",
            )}
          >
            <Icon
              className={cn("size-4", isActive ? "text-primary" : "text-slate-400")}
              aria-hidden="true"
            />
            {config.role === "student" ? "Student" : "Tutor"}
          </Link>
        );
      })}
    </nav>
  );
}
