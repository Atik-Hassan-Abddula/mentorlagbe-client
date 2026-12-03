
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Crown,
  GraduationCap,
  Loader2,
} from "lucide-react";

import { ThemeToggle } from "@/components/shared/theme-toggle";
import { useAuth } from "@/features/auth/use-auth";
import { apiRequest } from "@/services/api";

type PlanRole = "student" | "tutor";

type CheckoutResponse = {
  success: boolean;
  data: {
    sessionId: string;
    url: string;
  };
};

const plans = [
  {
    title: "Student Pro",
    role: "student" as const,
    price: "5",
    description: "For students who want a better learning experience.",
    features: [
      "Unlimited tuition bookmarks",
      "Manage tuition applications",
      "Dedicated student dashboard",
    ],
  },
  {
    title: "Tutor Pro",
    role: "tutor" as const,
    price: "10",
    description: "For tutors who want to grow their teaching career.",
    features: [
      "Unlimited tuition posts",
      "Manage student applicants",
      "Pro tutor badge",
    ],
  },
];

export default function PricingPage() {
  const router = useRouter();
  const { user, token, isAuthenticated, isLoading } = useAuth();

  const [loadingPlan, setLoadingPlan] = useState<PlanRole | null>(null);
  const [error, setError] = useState("");

  const handleCheckout = async (planRole: PlanRole) => {
    setError("");

    if (isLoading) return;

    if (!isAuthenticated || !user) {
      router.push("/sign-in");
      return;
    }

    if (user.role !== planRole) {
      setError(
        `This plan is only available for ${planRole === "student" ? "students" : "tutors"}.`,
      );
      return;
    }

    if (!token) {
      setError("Your authentication session is not ready. Please try again.");
      return;
    }

    try {
      setLoadingPlan(planRole);

      const response = await apiRequest<CheckoutResponse>(
        "/api/payments/checkout",
        {
          method: "POST",
          token,
        },
      );

      if (!response.data?.url) {
        throw new Error("Stripe Checkout URL was not returned.");
      }

      window.location.assign(response.data.url);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to start Stripe Checkout. Please try again.",
      );
      setLoadingPlan(null);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-16 dark:bg-slate-950">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
          >
            <ArrowLeft className="size-4" />
            Back to Home
          </Link>

          <ThemeToggle />
        </div>

        <div className="reveal mb-12 text-center">
          <p className="font-semibold text-blue-600 dark:text-blue-400">MENTORLAGBE PLANS</p>

          <h1 className="mt-3 text-4xl font-extrabold text-slate-900 dark:text-white">
            Choose Your Plan
          </h1>

          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Choose a plan that supports your learning and teaching journey.
          </p>

          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            Monthly subscription · Stripe Sandbox prices
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300"
          >
            {error}
          </div>
        )}

        <div className="reveal-grid grid gap-6 md:grid-cols-2">
          {plans.map((plan) => {
            const isCorrectRole = user?.role === plan.role;
            const isBusy = loadingPlan === plan.role;

            const roleMismatch =
              isAuthenticated && user && !isCorrectRole;

            return (
              <section
                key={plan.role}
                className="reveal rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 motion-safe:hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/5 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-900"
              >
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-blue-50 p-3 text-blue-600 dark:bg-blue-950">
                    {plan.role === "tutor" ? (
                      <Crown className="size-6" />
                    ) : (
                      <GraduationCap className="size-6" />
                    )}
                  </span>

                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {plan.title}
                  </h2>
                </div>

                <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">
                  {plan.description}
                </p>

                <p className="mt-6 text-4xl font-extrabold text-slate-900 dark:text-white">
                  ${plan.price}
                  <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    {" "}/ month
                  </span>
                </p>

                <ul className="mt-7 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="size-5 shrink-0 text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => handleCheckout(plan.role)}
                  disabled={
                    isLoading ||
                    loadingPlan !== null ||
                    Boolean(roleMismatch)
                  }
                  className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition duration-200 motion-safe:hover:-translate-y-0.5 hover:bg-blue-700 active:translate-y-0 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50"
                >
                  {isBusy ? (
                    <>
                      <Loader2 className="size-5 animate-spin" />
                      Redirecting...
                    </>
                  ) : isLoading ? (
                    "Checking session..."
                  ) : !isAuthenticated ? (
                    "Sign in to Subscribe"
                  ) : roleMismatch ? (
                    "Not Available for Your Role"
                  ) : (
                    "Subscribe with Stripe"
                  )}
                </button>
              </section>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/"
            className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
