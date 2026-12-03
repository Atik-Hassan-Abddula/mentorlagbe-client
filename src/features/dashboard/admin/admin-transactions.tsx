
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Clock3,
  CreditCard,
  LoaderCircle,
  RefreshCw,
  Search,
  ShieldCheck,
  XCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { useAuth } from "@/features/auth";
import { getAllPayments } from "@/features/payments/api";
import type {
  Payment,
  PaymentStatus,
} from "@/features/payments/types";

type StatusFilter = "all" | PaymentStatus;

function formatDate(date: string) {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatAmount(amount: number, currency: string) {
  return new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(amount);
}

export function AdminTransactions() {
  const router = useRouter();

  const { user, role, token, isAuthenticated, isLoading } = useAuth();

  const [payments, setPayments] = useState<Payment[]>([]);
  const [isFetching, setIsFetching] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<StatusFilter>("all");

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }

    if (role === "student") {
      router.replace("/dashboard/student");
      return;
    }

    if (role === "tutor") {
      router.replace("/dashboard/tutor");
      return;
    }

    if (role !== "admin") {
      router.replace("/");
    }
  }, [isLoading, isAuthenticated, role, router]);

  const loadPayments = useCallback(async () => {
    if (!token) {
      setError("Authentication token is missing. Please sign in again.");
      setIsFetching(false);
      return;
    }

    setIsFetching(true);
    setError(null);

    try {
      const response = await getAllPayments(token);
      setPayments(response.data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not load transactions. Please try again.",
      );
    } finally {
      setIsFetching(false);
    }
  }, [token]);

  useEffect(() => {
    if (!isLoading && isAuthenticated && role === "admin" && token) {
      void loadPayments();
    }
  }, [isLoading, isAuthenticated, role, token, loadPayments]);

  const counts = useMemo(
    () => ({
      total: payments.length,
      paid: payments.filter((item) => item.status === "paid").length,
      pending: payments.filter((item) => item.status === "pending").length,
      failed: payments.filter((item) => item.status === "failed").length,
    }),
    [payments],
  );

  const filteredPayments = useMemo(() => {
    const query = search.trim().toLowerCase();

    return payments.filter((payment) => {
      const matchesSearch =
        payment.user?.name.toLowerCase().includes(query) ||
        payment.user?.email.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "all" || payment.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [payments, search, statusFilter]);

  if (isLoading || !isAuthenticated || !user || role !== "admin") {
    return (
      <main className="flex flex-1 items-center justify-center py-16">
        <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
          <LoaderCircle className="size-5 animate-spin text-blue-600" />
          Checking admin access...
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-slate-50 px-4 py-10 dark:bg-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 flex items-center gap-2 text-blue-600">
              <ShieldCheck className="size-5" />
              <span className="text-sm font-semibold">Admin Panel</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Payment Transactions
            </h1>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Monitor and review all platform payment records.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            disabled={isFetching}
            onClick={() => void loadPayments()}
            className="gap-2 self-start"
          >
            <RefreshCw
              className={`size-4 ${isFetching ? "animate-spin" : ""}`}
            />
            Refresh Transactions
          </Button>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SummaryCard
            title="Total Transactions"
            count={counts.total}
            icon={CreditCard}
          />

          <SummaryCard
            title="Paid Transactions"
            count={counts.paid}
            icon={CheckCircle2}
          />

          <SummaryCard
            title="Pending Transactions"
            count={counts.pending}
            icon={Clock3}
          />

          <SummaryCard
            title="Failed Transactions"
            count={counts.failed}
            icon={XCircle}
          />
        </section>

        <Card className="rounded-2xl border-slate-200 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <CardHeader>
            <CardTitle className="text-xl">
              Transaction History
            </CardTitle>

            <CardDescription>
              Search payment records and filter them by payment status.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5">
            <div className="flex flex-col gap-3 md:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />

                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search by user name or email..."
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:ring-blue-950"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(event.target.value as StatusFilter)
                }
                className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                aria-label="Filter transactions by status"
              >
                <option value="all">All Statuses</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
            </div>

            {error && (
              <div
                role="alert"
                className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-2">
                  <AlertCircle className="size-5 shrink-0" />
                  {error}
                </div>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => void loadPayments()}
                >
                  Try Again
                </Button>
              </div>
            )}

            {isFetching ? (
              <div className="flex min-h-48 items-center justify-center gap-3 text-sm text-slate-500">
                <LoaderCircle className="size-5 animate-spin text-blue-600" />
                Loading transactions...
              </div>
            ) : !error && filteredPayments.length === 0 ? (
              <div className="flex min-h-48 flex-col items-center justify-center text-center">
                <CreditCard className="mb-3 size-10 text-slate-300" />

                <h3 className="font-semibold text-slate-800 dark:text-white">
                  No transactions found
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  There are no matching payment records.
                </p>
              </div>
            ) : !error ? (
              <>
                <div className="text-sm text-slate-500 dark:text-slate-400">
                  Showing {filteredPayments.length} of {payments.length} transactions
                </div>

                <div className="overflow-x-auto overscroll-x-contain rounded-xl border border-slate-200 [scrollbar-width:thin] dark:border-slate-800">
                  <table className="w-full min-w-[850px] text-left text-sm">
                    <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                      <tr>
                        <th className="px-5 py-4 font-semibold">User</th>
                        <th className="px-5 py-4 font-semibold">Email</th>
                        <th className="px-5 py-4 font-semibold">Amount</th>
                        <th className="px-5 py-4 font-semibold">Provider</th>
                        <th className="px-5 py-4 font-semibold">Status</th>
                        <th className="px-5 py-4 font-semibold">Date</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {filteredPayments.map((payment) => (
                        <tr
                          key={payment.id}
                          className="transition hover:bg-slate-50 dark:hover:bg-slate-800/50"
                        >
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                                {payment.user?.name?.charAt(0).toUpperCase() ?? "U"}
                              </div>

                              <span className="font-semibold text-slate-800 dark:text-slate-200">
                                {payment.user?.name ?? "Unknown User"}
                              </span>
                            </div>
                          </td>

                          <td className="px-5 py-4 text-slate-600 dark:text-slate-400">
                            {payment.user?.email ?? "Unavailable"}
                          </td>

                          <td className="px-5 py-4 font-semibold text-slate-800 dark:text-slate-200">
                            {formatAmount(payment.amount, payment.currency)}
                          </td>

                          <td className="px-5 py-4 capitalize text-slate-600 dark:text-slate-400">
                            {payment.provider}
                          </td>

                          <td className="px-5 py-4">
                            <StatusBadge status={payment.status} />
                          </td>

                          <td className="px-5 py-4 whitespace-nowrap text-slate-600 dark:text-slate-400">
                            {formatDate(payment.createdAt)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            ) : null}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

function SummaryCard({
  title,
  count,
  icon: Icon,
}: {
  title: string;
  count: number;
  icon: typeof CreditCard;
}) {
  return (
    <Card className="rounded-2xl border-slate-200 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <CardContent className="flex items-center justify-between p-5">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {title}
          </p>

          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
            {count}
          </p>
        </div>

        <span className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
          <Icon className="size-5" />
        </span>
      </CardContent>
    </Card>
  );
}

function StatusBadge({ status }: { status: PaymentStatus }) {
  const styles = {
    paid: "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300",
    pending: "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
    failed: "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${styles[status]}`}
    >
      {status}
    </span>
  );
}
