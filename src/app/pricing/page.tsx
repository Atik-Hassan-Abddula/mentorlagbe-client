
import Link from "next/link";
import { CheckCircle2, Crown, GraduationCap } from "lucide-react";

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-16 dark:bg-slate-950">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <p className="font-semibold text-blue-600">MENTORLAGBE PLANS</p>
          <h1 className="mt-3 text-4xl font-extrabold text-slate-900 dark:text-white">
            Choose Your Plan
          </h1>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Choose a plan that supports your learning and teaching journey.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <PlanCard
            title="Student Pro"
            price="10"
            description="For students who want priority booking."
            features={[
              "Priority tuition booking",
              "Manage applications",
              "Dedicated student dashboard",
            ]}
          />

          <PlanCard
            title="Tutor Pro"
            price="15"
            description="For tutors who want unlimited tuition posts."
            features={[
              "Unlimited tuition posts",
              "Manage student applicants",
              "Pro tutor badge",
            ]}
          />
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/"
            className="font-semibold text-blue-600 hover:underline"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}

function PlanCard({
  title,
  price,
  description,
  features,
}: {
  title: string;
  price: string;
  description: string;
  features: string[];
}) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-3">
        <span className="rounded-xl bg-blue-50 p-3 text-blue-600 dark:bg-blue-950">
          {title === "Tutor Pro" ? (
            <Crown className="size-6" />
          ) : (
            <GraduationCap className="size-6" />
          )}
        </span>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          {title}
        </h2>
      </div>

      <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">
        {description}
      </p>

      <p className="mt-6 text-4xl font-extrabold text-slate-900 dark:text-white">
        ${price}
        <span className="text-sm font-medium text-slate-500"> / plan</span>
      </p>

      <ul className="mt-7 space-y-3">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <CheckCircle2 className="size-5 shrink-0 text-green-500" />
            {feature}
          </li>
        ))}
      </ul>

      <p className="mt-8 rounded-xl bg-amber-50 p-3 text-xs text-amber-800 dark:bg-amber-950/30 dark:text-amber-300">
        Stripe checkout integration is not connected yet.
      </p>
    </section>
  );
}
