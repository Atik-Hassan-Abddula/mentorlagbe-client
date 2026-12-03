import { CircleCheck, ShieldCheck, Sparkles } from "lucide-react";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { BrandMark } from "@/features/auth/components/brand-mark";

const BENEFITS = [
  {
    title: "Support that fits",
    description: "Choose the learning support that matches your goals.",
  },
  {
    title: "Built for both sides",
    description: "Students learn and tutors grow on the same platform.",
  },
  {
    title: "Simple and secure",
    description: "Create your account in minutes with secure authentication.",
  },
];

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative flex min-h-svh flex-1 bg-slate-50 [--primary:oklch(0.546_0.245_262.881)] [--primary-foreground:oklch(0.985_0_0)] [--ring:oklch(0.623_0.214_259.815)] dark:bg-slate-950">
      <div className="absolute top-4 right-4 z-20 lg:top-6 lg:right-6">
        <ThemeToggle />
      </div>

      <div className="mx-auto grid w-full max-w-[1500px] flex-1 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <aside className="relative hidden flex-col justify-between overflow-hidden border-r border-slate-200/70 bg-white px-10 py-10 lg:flex xl:px-16 dark:border-slate-800 dark:bg-slate-950">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -left-24 size-80 rounded-full bg-blue-50/80 blur-3xl dark:bg-blue-950/30"
          />

          <BrandMark className="relative" />

          <div className="relative max-w-lg py-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Start your journey
            </span>

            <p className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-slate-900 dark:text-white xl:text-[2.75rem]">
              Learning that fits your goals.
            </p>
            <p className="mt-4 max-w-md text-base leading-7 text-slate-600 dark:text-slate-400">
              MentorLagbe brings students and tutors together in one focused,
              supportive learning space.
            </p>

            <ul className="mt-8 space-y-5">
              {BENEFITS.map((benefit) => (
                <li key={benefit.title} className="flex gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-primary dark:bg-blue-950/60 dark:text-blue-400">
                    <CircleCheck className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {benefit.title}
                    </p>
                    <p className="mt-0.5 text-sm leading-6 text-slate-500 dark:text-slate-400">
                      {benefit.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <p className="relative text-sm text-slate-500 dark:text-slate-400">
            © MentorLagbe. All rights reserved.
          </p>
        </aside>

        <main className="flex flex-col items-center justify-center px-4 py-10 sm:px-6 lg:px-10 lg:py-12">
          <div className="mb-8 flex w-full max-w-md flex-col items-center gap-3 lg:hidden">
            <BrandMark />
            <p className="text-center text-sm text-slate-500 dark:text-slate-400">
              Smart Tuition &amp; Mentorship Platform
            </p>
          </div>

          <div className="auth-animated-border w-full max-w-md">{children}</div>

          <p className="mt-6 flex items-center justify-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            Secure authentication powered by MentorLagbe
          </p>
        </main>
      </div>
    </div>
  );
}
