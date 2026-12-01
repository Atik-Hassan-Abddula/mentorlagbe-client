import type { Metadata } from "next";
import { SignupForm } from "@/features/auth/components/signup-form";

export const metadata: Metadata = {
  title: "Student Signup | MentorLagbe",
  description:
    "Create your MentorLagbe student account and start finding the right tutor.",
};

export default function StudentSignupPage() {
  return <SignupForm role="student" />;
}
