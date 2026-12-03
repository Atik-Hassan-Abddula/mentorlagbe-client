
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  GraduationCap,
  LoaderCircle,
  MapPin,
  Search,
  Wifi,
} from "lucide-react";

import { getTuitions } from "@/features/tuitions/api";
import type { Tuition } from "@/features/tuitions/types";
import { ThemeToggle } from "@/components/shared/theme-toggle";

function formatDate(date: string) {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Recently posted";
  }

  return parsedDate.toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function TuitionsPage() {
  const [tuitions, setTuitions] = useState<Tuition[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadTuitions = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await getTuitions();
      setTuitions(response.data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not load tuition listings. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadTuitions();
  }, [loadTuitions]);

  const filteredTuitions = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) return tuitions;

    return tuitions.filter((tuition) =>
      [
        tuition.title,
        tuition.subject,
        tuition.classLevel,
        tuition.location,
        tuition.mode,
        tuition.tutorName,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search),
    );
  }, [tuitions, searchTerm]);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-16 dark:bg-slate-950 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-slate-600 transition hover:text-teal-600 dark:text-slate-300 dark:hover:text-teal-400"
          >
            <ArrowLeft className="size-4" />
            Back to Home
          </Link>

          <ThemeToggle />
        </div>

        <div className="text-center">
          <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300">
            <BookOpen className="size-8" />
          </div>

          <h1 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Explore All Tuitions
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-slate-600 dark:text-slate-400">
            Discover tutors and find learning opportunities that match your
            interests and goals.
          </p>
        </div>

        <div className="mx-auto mt-10 flex max-w-xl items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
          <Search className="size-5 shrink-0 text-slate-400" />
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search by subject, class, tutor or location..."
            aria-label="Search tuition listings"
            className="w-full bg-transparent text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
          />
        </div>

        <section className="mt-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Available Tuition Opportunities
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {isLoading
                  ? "Loading tuition listings..."
                  : `${filteredTuitions.length} tuition ${
                      filteredTuitions.length === 1 ? "listing" : "listings"
                    } found`}
              </p>
            </div>

            <button
              type="button"
              onClick={() => void loadTuitions()}
              disabled={isLoading}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {isLoading && (
                <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
              )}
              {isLoading ? "Refreshing..." : "Refresh"}
            </button>
          </div>

          {isLoading ? (
            <div className="flex min-h-64 flex-col items-center justify-center gap-3 text-slate-500">
              <LoaderCircle className="size-8 animate-spin text-teal-600" />
              <p className="text-sm">Loading available tuitions...</p>
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-900 dark:bg-red-950/30">
              <p className="text-sm text-red-600 dark:text-red-400">
                {error}
              </p>
              <button
                type="button"
                onClick={() => void loadTuitions()}
                className="mt-4 rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white hover:bg-red-700"
              >
                Try Again
              </button>
            </div>
          ) : filteredTuitions.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
              <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-slate-800">
                <BookOpen className="size-7" />
              </div>

              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                {tuitions.length === 0
                  ? "No tuition listings available yet"
                  : "No matching tuition found"}
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm text-slate-500 dark:text-slate-400">
                {tuitions.length === 0
                  ? "Approved and active tuition listings will appear here."
                  : "Try searching with a different subject, class or location."}
              </p>

              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="mt-5 text-sm font-semibold text-teal-600 hover:text-teal-700"
                >
                  Clear Search
                </button>
              )}
            </div>
          ) : (
            <div className="reveal-grid grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredTuitions.map((tuition) => (
                <article
                  key={tuition._id}
                  className="reveal flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 motion-safe:hover:-translate-y-1 hover:border-teal-300 hover:shadow-xl hover:shadow-teal-950/5 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-800"
                >
                  <div className="flex items-center justify-between gap-3 bg-teal-50 px-5 py-4 dark:bg-teal-950/40">
                    <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-700 dark:bg-teal-900 dark:text-teal-300">
                      {tuition.subject}
                    </span>

                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {tuition.mode}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {tuition.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                      {tuition.classLevel}
                    </p>

                    <div className="mt-5 space-y-3">
                      <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                        <GraduationCap className="size-4 text-teal-600" />
                        <span>{tuition.tutorName}</span>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                        <MapPin className="size-4 text-teal-600" />
                        <span>{tuition.location || "Location not specified"}</span>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                        {tuition.mode === "Online" ? (
                          <Wifi className="size-4 text-teal-600" />
                        ) : (
                          <MapPin className="size-4 text-teal-600" />
                        )}
                        <span>{tuition.mode} Tuition</span>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                        <CalendarDays className="size-4 text-teal-600" />
                        <span>{tuition.daysPerWeek} days per week</span>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          Monthly Fee
                        </span>
                        <span className="text-lg font-bold text-teal-700 dark:text-teal-400">
                          ৳{tuition.monthlyFee.toLocaleString("en-BD")}
                        </span>
                      </div>

                      <p className="mt-2 text-xs text-slate-400">
                        Posted {formatDate(tuition.createdAt)}
                      </p>
                    </div>

                    <div className="mt-5 rounded-lg bg-slate-50 p-3 dark:bg-slate-800/70">
                      <p className="line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        {tuition.description}
                      </p>
                    </div>

                    {/* View Details Button */}
                    <Link
                      href={`/tuitions/${tuition._id}`}
                      className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition duration-200 motion-safe:hover:-translate-y-0.5 hover:bg-teal-700 active:translate-y-0 active:scale-[0.99]"
                    >
                      View Details
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
