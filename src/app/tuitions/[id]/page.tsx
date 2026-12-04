
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  LoaderCircle,
  MapPin,
  UserRound,
  Wifi,
} from "lucide-react";

import { getTuitionById } from "@/features/tuitions/api";
import type { Tuition } from "@/features/tuitions/types";
import { createApplication } from "@/features/applications/api";
import { useAuth } from "@/features/auth/use-auth";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { BookmarkButton } from "@/features/bookmarks/components/bookmark-button";

export default function TuitionDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { user, role, token, isLoading: isAuthLoading } = useAuth();

  const [tuition, setTuition] = useState<Tuition | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [studentPhone, setStudentPhone] = useState("");
  const [preferredSchedule, setPreferredSchedule] = useState("");
  const [studentNote, setStudentNote] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [applicationError, setApplicationError] = useState("");

  useEffect(() => {
    async function loadTuition() {
      try {
        setIsLoading(true);
        setError(null);

        const response = await getTuitionById(params.id);
        setTuition(response.data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load tuition details.",
        );
      } finally {
        setIsLoading(false);
      }
    }

    if (params.id) {
      void loadTuition();
    }
  }, [params.id]);

  async function handleApply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!token || role !== "student") {
      router.push("/login");
      return;
    }

    setIsSubmitting(true);
    setApplicationError("");
    setSuccessMessage("");

    try {
      await createApplication(
        {
          tuitionId: params.id,
          studentPhone,
          preferredSchedule,
          studentNote: studentNote.trim() || undefined,
        },
        token,
      );

      setSuccessMessage(
        "Your application has been submitted successfully!",
      );

      setStudentPhone("");
      setPreferredSchedule("");
      setStudentNote("");
    } catch (err) {
      setApplicationError(
        err instanceof Error
          ? err.message
          : "Could not submit your application. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isLoading || isAuthLoading) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="flex flex-col items-center gap-3 text-slate-500">
          <LoaderCircle className="size-9 animate-spin text-teal-600" />
          <p>Loading tuition details...</p>
        </div>
      </main>
    );
  }

  if (error || !tuition) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-4 dark:bg-slate-950">
        <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
          <BookOpen className="mx-auto size-10 text-slate-400" />
          <h1 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
            Tuition Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            {error || "This tuition may not be available anymore."}
          </p>
          <Link
            href="/tuitions"
            className="mt-6 inline-flex rounded-lg bg-teal-600 px-5 py-2.5 font-semibold text-white transition hover:bg-teal-700"
          >
            Browse Tuitions
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 dark:bg-slate-950 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link
            href="/tuitions"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-teal-600 dark:text-slate-300 dark:hover:text-teal-400"
          >
            <ArrowLeft className="size-4" />
            Back to Tuitions
          </Link>

          <ThemeToggle />
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          {tuition.bannerImage ? (
            <div className="media-zoom overflow-hidden">
              <img
                src={tuition.bannerImage}
                alt={tuition.title}
                decoding="async"
                className="h-56 w-full object-cover sm:h-72"
              />
            </div>
          ) : (
            <div className="flex h-56 items-center justify-center bg-gradient-to-r from-teal-600 to-cyan-700 sm:h-72">
              <GraduationCap className="size-24 text-white/80" />
            </div>
          )}

          <div className="p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-teal-100 px-4 py-1.5 text-sm font-semibold text-teal-700 dark:bg-teal-900/50 dark:text-teal-300">
                {tuition.subject}
              </span>

              <span className="rounded-full bg-slate-100 px-4 py-1.5 text-sm font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {tuition.mode}
              </span>

              <BookmarkButton tuitionId={tuition._id} />
            </div>

            <h1 className="mt-5 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
              {tuition.title}
            </h1>

            <p className="mt-3 text-slate-500 dark:text-slate-400">
              {tuition.classLevel}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
                <MapPin className="size-5 text-teal-600" />
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                  Location
                </p>
                <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                  {tuition.location || "Not specified"}
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
                {tuition.mode === "Online" ? (
                  <Wifi className="size-5 text-teal-600" />
                ) : (
                  <MapPin className="size-5 text-teal-600" />
                )}
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                  Tuition Mode
                </p>
                <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                  {tuition.mode}
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
                <CalendarDays className="size-5 text-teal-600" />
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                  Weekly Schedule
                </p>
                <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                  {tuition.daysPerWeek} Days / Week
                </p>
              </div>

              <div className="rounded-xl bg-teal-50 p-4 dark:bg-teal-950/40">
                <BookOpen className="size-5 text-teal-600" />
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                  Monthly Fee
                </p>
                <p className="mt-1 text-xl font-bold text-teal-700 dark:text-teal-400">
                  ৳{tuition.monthlyFee.toLocaleString("en-BD")}
                </p>
              </div>
            </div>

            <section className="mt-10">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                About This Tuition
              </h2>
              <p className="mt-4 whitespace-pre-line leading-8 text-slate-600 dark:text-slate-300">
                {tuition.description}
              </p>
            </section>

            <section className="mt-10 border-t border-slate-200 pt-8 dark:border-slate-800">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Tutor Information
              </h2>

              <div className="mt-5 flex flex-wrap items-center gap-4 rounded-2xl bg-slate-50 p-5 dark:bg-slate-800">
                <div className="flex size-14 items-center justify-center rounded-full bg-teal-100 text-teal-700 dark:bg-teal-900 dark:text-teal-300">
                  <UserRound className="size-7" />
                </div>

                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {tuition.tutorName}
                  </p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {tuition.tutorEmail}
                  </p>
                  <p className="mt-1 text-xs text-teal-600 dark:text-teal-400">
                    Tuition Tutor
                  </p>
                </div>
              </div>
            </section>

            {role === "student" && token ? (
              <section className="mt-10 border-t border-slate-200 pt-8 dark:border-slate-800">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Apply for This Tuition
                </h2>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  Submit your information to apply for this learning opportunity.
                </p>

                {successMessage ? (
                  <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-5 text-green-700 dark:border-green-900 dark:bg-green-950/30 dark:text-green-300">
                    <div className="flex items-center gap-2 font-semibold">
                      <CheckCircle2 className="size-5" />
                      Application Submitted
                    </div>
                    <p className="mt-2 text-sm">{successMessage}</p>
                    <Link
                      href="/dashboard/student"
                      className="mt-4 inline-block text-sm font-semibold underline"
                    >
                      View My Dashboard
                    </Link>
                  </div>
                ) : (
                  <form onSubmit={handleApply} className="mt-6 space-y-5">
                    <div>
                      <label
                        htmlFor="studentPhone"
                        className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                      >
                        Phone Number
                      </label>
                      <input
                        id="studentPhone"
                        type="tel"
                        required
                        value={studentPhone}
                        onChange={(event) => setStudentPhone(event.target.value)}
                        placeholder="01XXXXXXXXX"
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="preferredSchedule"
                        className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                      >
                        Preferred Schedule
                      </label>
                      <input
                        id="preferredSchedule"
                        type="text"
                        required
                        value={preferredSchedule}
                        onChange={(event) =>
                          setPreferredSchedule(event.target.value)
                        }
                        placeholder="Example: 4 PM - 6 PM, Saturday to Wednesday"
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="studentNote"
                        className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                      >
                        Additional Note (Optional)
                      </label>
                      <textarea
                        id="studentNote"
                        rows={4}
                        value={studentNote}
                        onChange={(event) => setStudentNote(event.target.value)}
                        placeholder="Tell the tutor about your learning goals..."
                        className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                    </div>

                    {applicationError && (
                      <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950/30 dark:text-red-400">
                        {applicationError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3.5 font-semibold text-white transition motion-safe:hover:-translate-y-0.5 hover:bg-teal-700 active:translate-y-0 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-60 sm:w-auto"
                    >
                      {isSubmitting && (
                        <LoaderCircle className="size-5 animate-spin" />
                      )}
                      {isSubmitting ? "Submitting..." : "Apply for Tuition"}
                    </button>
                  </form>
                )}
              </section>
            ) : !user ? (
              <section className="mt-10 rounded-2xl bg-teal-50 p-6 dark:bg-teal-950/30">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Interested in This Tuition?
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Sign in with your Student account to apply.
                </p>
                <Link
                  href="/login"
                  className="mt-5 inline-flex rounded-lg bg-teal-600 px-5 py-2.5 font-semibold text-white transition hover:bg-teal-700"
                >
                  Sign In to Apply
                </Link>
              </section>
            ) : null}
          </div>
        </div>
      </div>
    </main>
  );
}
