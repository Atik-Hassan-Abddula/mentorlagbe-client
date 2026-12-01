
import type { Metadata } from "next";
import { LoginForm } from "@/features/auth/components/login-form";

export const metadata: Metadata = {
  title: "Sign In | MentorLagbe",
  description: "Sign in to continue your MentorLagbe journey.",
};

export default function SignInPage() {
  return <LoginForm />;
}
