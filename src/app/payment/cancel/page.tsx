
import Link from "next/link";
import {
  XCircle,
  RefreshCw,
  Home,
  ShieldAlert,
} from "lucide-react";

export default function PaymentCancelPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-12 text-white">
      <section className="w-full max-w-lg rounded-3xl border border-white/10 bg-slate-900 p-8 text-center shadow-2xl sm:p-10">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-red-500/10">
          <XCircle className="h-12 w-12 text-red-400" />
        </div>

        <h1 className="text-3xl font-bold text-red-400">
          Payment Cancelled
        </h1>

        <p className="mt-4 leading-7 text-slate-300">
          Your payment process was cancelled. No successful
          subscription payment was confirmed through this checkout.
        </p>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-left">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />

          <p className="text-sm leading-6 text-slate-400">
            If you cancelled the checkout by mistake, you can return
            to the pricing page and try again. If money appears to
            have been deducted, please contact support before
            attempting another payment.
          </p>
        </div>

        <Link
          href="/pricing"
          className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-700"
        >
          <RefreshCw size={18} />
          Try Again
        </Link>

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
