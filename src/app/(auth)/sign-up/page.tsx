
import type { Metadata } from "next";
import Link from "next/link";
import {
  GraduationCap,
  UserRoundCheck,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Sign Up | MentorLagbe",
  description: "Choose your account type and join MentorLagbe.",
};

export default function SignUpPage() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-slate-50 px-4 py-16 dark:bg-slate-950">
      <div className="w-full max-w-3xl">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Join MentorLagbe
          </h1>

          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Choose how you want to use our platform.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all motion-safe:hover:-translate-y-1 hover:border-blue-400 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-5 flex size-14 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
              <GraduationCap size={30} />
            </div>

            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              I am a Student
            </h2>

            <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600 dark:text-slate-400">
              Find qualified tutors and achieve your learning goals.
            </p>

            <Button
              asChild
              className="mt-6 h-11 w-full bg-blue-600 text-white hover:bg-blue-700"
            >
              <Link href="/signup/student">
                Continue as Student
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all motion-safe:hover:-translate-y-1 hover:border-blue-400 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-5 flex size-14 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
              <UserRoundCheck size={30} />
            </div>

            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              I am a Tutor
            </h2>

            <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600 dark:text-slate-400">
              Share your knowledge and connect with students.
            </p>

            <Button
              asChild
              variant="outline"
              className="mt-6 h-11 w-full"
            >
              <Link href="/signup/tutor">
                Continue as Tutor
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-slate-600 dark:text-slate-400">
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            Sign In
          </Link>
        </p>
      </div>
    </main>
  );
}
