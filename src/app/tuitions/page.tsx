
import Link from "next/link";
import { BookOpen, Search, ArrowLeft } from "lucide-react";

export default function TuitionsPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-16 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-sm text-slate-600 hover:text-teal-600 dark:text-slate-300"
        >
          <ArrowLeft className="size-4" />
          Back to Home
        </Link>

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
          <Search className="size-5 text-slate-400" />
          <input
            type="search"
            placeholder="Search tuition by subject..."
            className="w-full bg-transparent text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
          />
        </div>

        <div className="mt-14 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            No tuition listings available yet
          </h2>

          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
            Approved and active tuition listings will appear here.
          </p>
        </div>
      </div>
    </main>
  );
}
