
"use client";

import { useCallback, useEffect, useState } from "react";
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
  X,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  getTuitions,
  type TuitionPagination,
} from "@/features/tuitions/api";
import type { Tuition } from "@/features/tuitions/types";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { BookmarkButton } from "@/features/bookmarks/components/bookmark-button";

const PAGE_LIMIT = 6;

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
  const [classLevel, setClassLevel] = useState("");
  const [mode, setMode] = useState<"" | "Online" | "Offline">("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] =
    useState<TuitionPagination | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadTuitions = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await getTuitions({
        search: searchTerm,
        classLevel,
        mode: mode || undefined,
        page: currentPage,
        limit: PAGE_LIMIT,
      });

      setTuitions(response.data);
      setPagination(response.pagination ?? null);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not load tuition listings. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  }, [searchTerm, classLevel, mode, currentPage]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      void loadTuitions();
    }, 400);

    return () => clearTimeout(timeoutId);
  }, [loadTuitions]);

  const clearFilters = () => {
    setSearchTerm("");
    setClassLevel("");
    setMode("");
    setCurrentPage(1);
  };

  const hasActiveFilters = Boolean(
    searchTerm.trim() || classLevel || mode,
  );

  const totalItems = pagination?.totalItems ?? tuitions.length;
  const totalPages = Math.max(1, pagination?.totalPages ?? 1);

  const pageWindowStart = Math.max(
    1,
    Math.min(currentPage - 2, totalPages - 4),
  );

  const pageNumbers = Array.from(
    { length: Math.min(5, totalPages) },
    (_, index) => pageWindowStart + index,
  );

  const firstItem =
    totalItems === 0 ? 0 : (currentPage - 1) * PAGE_LIMIT + 1;

  const lastItem = Math.min(
    currentPage * PAGE_LIMIT,
    totalItems,
  );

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

        {/* Search and Filters */}
        <div className="mx-auto mt-10 max-w-4xl rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <div className="mb-4 flex items-center gap-2 text-slate-800 dark:text-white">
            <SlidersHorizontal className="size-5 text-teal-600" />
            <h2 className="font-semibold">Search & Filter Tuitions</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {/* Search */}
            <div className="md:col-span-3">
              <label
                htmlFor="tuition-search"
                className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Search by Title or Subject
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-teal-500 dark:border-slate-700 dark:bg-slate-800">
                <Search className="size-5 shrink-0 text-slate-400" />

                <input
                  id="tuition-search"
                  type="search"
                  value={searchTerm}
                  onChange={(event) => {
                    setSearchTerm(event.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="e.g. Mathematics, English..."
                  className="w-full bg-transparent text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
                />

                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm("");
                      setCurrentPage(1);
                    }}
                    aria-label="Clear search"
                    className="text-slate-400 hover:text-slate-700 dark:hover:text-white"
                  >
                    <X className="size-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Class Level */}
            <div>
              <label
                htmlFor="class-filter"
                className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Class Level
              </label>

              <select
                id="class-filter"
                value={classLevel}
                onChange={(event) => {
                  setClassLevel(event.target.value);
                  setCurrentPage(1);
                }}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option value="">All Classes</option>

                {Array.from({ length: 12 }, (_, index) => (
                  <option key={index + 1} value={`Class ${index + 1}`}>
                    Class {index + 1}
                  </option>
                ))}

                <option value="HSC">HSC</option>
                <option value="University">University</option>
                <option value="Admission">Admission</option>
              </select>
            </div>

            {/* Mode */}
            <div>
              <label
                htmlFor="mode-filter"
                className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Tuition Mode
              </label>

              <select
                id="mode-filter"
                value={mode}
                onChange={(event) => {
                  setMode(event.target.value as "" | "Online" | "Offline");
                  setCurrentPage(1);
                }}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option value="">All Modes</option>
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
              </select>
            </div>

            {/* Clear Filters */}
            <div className="flex items-end">
              <button
                type="button"
                onClick={clearFilters}
                disabled={!hasActiveFilters}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="size-4" />
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* Tuition Listings */}
        <section className="mt-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Available Tuition Opportunities
              </h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {isLoading
                  ? "Loading tuition listings..."
                  : `${totalItems} tuition ${
                      totalItems === 1 ? "listing" : "listings"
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
          ) : tuitions.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
              <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-slate-800">
                <BookOpen className="size-7" />
              </div>

              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                {hasActiveFilters
                  ? "No matching tuition found"
                  : "No tuition listings available yet"}
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm text-slate-500 dark:text-slate-400">
                {hasActiveFilters
                  ? "Try changing your search or filter options."
                  : "Approved and active tuition listings will appear here."}
              </p>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 text-sm font-semibold text-teal-600 hover:text-teal-700"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          ) : (
            <>
              <div className="reveal-grid grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {tuitions.map((tuition) => (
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
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                            {tuition.title}
                          </h3>

                          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                            {tuition.classLevel}
                          </p>
                        </div>

                        <BookmarkButton
                          tuitionId={tuition._id}
                          className="shrink-0 px-3"
                        />
                      </div>

                      <div className="mt-5 space-y-3">
                        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                          <GraduationCap className="size-4 text-teal-600" />
                          <span>{tuition.tutorName}</span>
                        </div>

                        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                          <MapPin className="size-4 text-teal-600" />
                          <span>
                            {tuition.location || "Location not specified"}
                          </span>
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

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-10 flex flex-col items-center gap-4">
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Showing {firstItem}–{lastItem} of {totalItems} tuitions
                  </p>

                  <nav
                    aria-label="Tuition pagination"
                    className="flex flex-wrap items-center justify-center gap-2"
                  >
                    <button
                      type="button"
                      onClick={() => setCurrentPage((page) => page - 1)}
                      disabled={
                        isLoading ||
                        !(pagination?.hasPrevPage ?? currentPage > 1)
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      <ChevronLeft className="size-4" />
                      Previous
                    </button>

                    {pageNumbers.map((page) => (
                      <button
                        key={page}
                        type="button"
                        onClick={() => setCurrentPage(page)}
                        disabled={isLoading || currentPage === page}
                        aria-current={
                          currentPage === page ? "page" : undefined
                        }
                        className={`size-10 rounded-lg border text-sm font-semibold transition disabled:cursor-default ${
                          currentPage === page
                            ? "border-teal-600 bg-teal-600 text-white"
                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                        }`}
                      >
                        {page}
                      </button>
                    ))}

                    <button
                      type="button"
                      onClick={() => setCurrentPage((page) => page + 1)}
                      disabled={
                        isLoading ||
                        !(pagination?.hasNextPage ?? currentPage < totalPages)
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      Next
                      <ChevronRight className="size-4" />
                    </button>
                  </nav>
                </div>
              )}

              {totalPages > 1 && (
                <p className="mt-4 text-center text-xs text-slate-400">
                  Page {currentPage} of {totalPages}
                </p>
              )}
            </>
          )}
        </section>
      </div>
    </main>
  );
}
