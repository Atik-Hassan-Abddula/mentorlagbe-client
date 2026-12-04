
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Loader2,
  XCircle,
  Clock,
  ArrowRight,
  Home,
} from "lucide-react";

import { useAuth } from "@/features/auth/use-auth";
import { apiRequest } from "@/services/api";

type VerificationResponse = {
  success: boolean;
  data: {
    paid: boolean;
    status: string;
    paymentStatus: string;
  };
};

type PaymentState = "loading" | "success" | "pending" | "error";

export default function PaymentSuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const { token, isLoading: authLoading } = useAuth();

  const [status, setStatus] = useState<PaymentState>("loading");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (authLoading) return;

    if (!sessionId) {
      setStatus("error");
      setErrorMessage("Payment session ID was not found.");
      return;
    }

    if (!token) {
      setStatus("error");
      setErrorMessage("Please sign in again to verify your payment.");
      return;
    }

    let cancelled = false;

    const verifyPayment = async () => {
      try {
        const response = await apiRequest<VerificationResponse>(
          `/api/payments/verify?session_id=${encodeURIComponent(sessionId)}`,
          {
            method: "GET",
            token,
            cache: "no-store",
          },
        );

        if (cancelled) return;

        if (response.data.paid) {
          setStatus("success");
        } else {
          setStatus("pending");
        }
      } catch (error) {
        if (cancelled) return;

        setStatus("error");
        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Unable to verify your payment.",
        );
      }
    };

    void verifyPayment();

    return () => {
      cancelled = true;
    };
  }, [authLoading, sessionId, token]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-12 text-white">
      <section className="w-full max-w-lg rounded-3xl border border-white/10 bg-slate-900 p-8 text-center shadow-2xl sm:p-10">
        {status === "loading" && (
          <>
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-blue-500/10">
              <Loader2 className="h-10 w-10 animate-spin text-blue-400" />
            </div>

            <h1 className="text-2xl font-bold">
              Verifying Payment
            </h1>

            <p className="mt-3 text-slate-400">
              Please wait while we verify your payment securely.
            </p>
          </>
        )}

        {status === "success" && (
          <>
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10">
              <CheckCircle2 className="h-12 w-12 text-emerald-400" />
            </div>

            <h1 className="text-3xl font-bold text-emerald-400">
              Payment Successful!
            </h1>

            <p className="mt-4 leading-7 text-slate-300">
              Thank you! Your payment has been verified successfully.
              Your Pro subscription may take a short time to appear in
              your account.
            </p>

            <Link
              href="/dashboard/tutor"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-700"
            >
              Go to Dashboard
              <ArrowRight size={18} />
            </Link>
          </>
        )}

        {status === "pending" && (
          <>
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-amber-500/10">
              <Clock className="h-12 w-12 text-amber-400" />
            </div>

            <h1 className="text-2xl font-bold text-amber-400">
              Payment Processing
            </h1>

            <p className="mt-4 leading-7 text-slate-300">
              Your checkout is complete, but payment confirmation is
              still pending. Please check your account again shortly.
            </p>

            <Link
              href="/dashboard/tutor"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-700"
            >
              Go to Dashboard
              <ArrowRight size={18} />
            </Link>
          </>
        )}

        {status === "error" && (
          <>
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-red-500/10">
              <XCircle className="h-12 w-12 text-red-400" />
            </div>

            <h1 className="text-2xl font-bold text-red-400">
              Payment Verification Failed
            </h1>

            <p className="mt-4 leading-7 text-slate-300">
              {errorMessage ||
                "Something went wrong while verifying your payment."}
            </p>

            <Link
              href="/pricing"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-700"
            >
              Try Again
              <ArrowRight size={18} />
            </Link>
          </>
        )}

        <Link
          href="/"
          className="mt-5 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
        >
          <Home size={16} />
          Return Home
        </Link>
      </section>
    </main>
  );
}
