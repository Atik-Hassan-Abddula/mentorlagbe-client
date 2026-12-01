import type { Metadata } from "next";
import { SignupForm } from "@/features/auth/components/signup-form";

export const metadata: Metadata = {
  title: "Tutor Signup | MentorLagbe",
  description:
    "Join MentorLagbe as a tutor and share your knowledge with students.",
};

export default function TutorSignupPage() {
  return <SignupForm role="tutor" />;
}
