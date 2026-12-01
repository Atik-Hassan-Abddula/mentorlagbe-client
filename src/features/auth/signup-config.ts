import { GraduationCap, UserRoundCheck, type LucideIcon } from "lucide-react";
import type { UserRole } from "./types";

/** Roles that are allowed to self-register. Admin is intentionally excluded. */
export type SignupRole = Extract<UserRole, "student" | "tutor">;

export type SignupRoleConfig = {
  role: SignupRole;
  label: string;
  title: string;
  description: string;
  endpoint: string;
  dashboardPath: string;
  submitLabel: string;
  icon: LucideIcon;
  switchPrompt: string;
  switchLabel: string;
  switchHref: string;
};

export const SIGNUP_ROLES: Record<SignupRole, SignupRoleConfig> = {
  student: {
    role: "student",
    label: "Student account",
    title: "Create Your Student Account",
    description: "Find the right tutor and achieve your learning goals.",
    endpoint: "/api/auth/signup/student",
    dashboardPath: "/dashboard/student",
    submitLabel: "Create Account",
    icon: GraduationCap,
    switchPrompt: "Are you a tutor?",
    switchLabel: "Register as Tutor",
    switchHref: "/signup/tutor",
  },
  tutor: {
    role: "tutor",
    label: "Tutor account",
    title: "Join MentorLagbe as a Tutor",
    description:
      "Share your knowledge, inspire students, and grow your teaching career.",
    endpoint: "/api/auth/signup/tutor",
    dashboardPath: "/dashboard/tutor",
    submitLabel: "Create Account",
    icon: UserRoundCheck,
    switchPrompt: "Looking for a tutor?",
    switchLabel: "Register as Student",
    switchHref: "/signup/student",
  },
};
