"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/services/api";

type HealthResponse = {
  status: string;
  db: string;
};

type HealthState =
  | { phase: "loading" }
  | { phase: "success"; data: HealthResponse }
  | { phase: "error"; message: string };

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Unknown error";
}

export default function ApiTestPage() {
  const [state, setState] = useState<HealthState>({ phase: "loading" });

  useEffect(() => {
    let active = true;

    apiRequest<HealthResponse>("/health")
      .then((data) => {
        if (active) {
          setState({ phase: "success", data });
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setState({ phase: "error", message: getErrorMessage(error) });
        }
      });

    return () => {
      active = false;
    };
  }, []);

  function retry() {
    setState({ phase: "loading" });

    apiRequest<HealthResponse>("/health")
      .then((data) => {
        setState({ phase: "success", data });
      })
      .catch((error: unknown) => {
        setState({ phase: "error", message: getErrorMessage(error) });
      });
  }

  const isLoading = state.phase === "loading";

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 py-12 text-center">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">
          API connectivity test
        </h1>
        <p className="text-sm text-muted-foreground">
          Temporary check for <code>GET /health</code>.
        </p>
      </div>

      <section className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-sm">
        {state.phase === "loading" && (
          <div
            className="flex items-center justify-center gap-3 text-sm text-muted-foreground"
            role="status"
          >
            <span
              className="h-4 w-4 animate-spin rounded-full border-2 border-muted border-t-primary"
              aria-hidden="true"
            />
            Checking backend...
          </div>
        )}

        {state.phase === "success" && (
          <div className="space-y-4">
            <p className="font-medium text-emerald-600 dark:text-emerald-400">
              API connection successful
            </p>
            <dl className="grid gap-2 text-left text-sm">
              <div className="flex items-center justify-between gap-4 rounded-md bg-muted/50 px-3 py-2">
                <dt className="text-muted-foreground">status</dt>
                <dd className="font-mono font-medium">{state.data.status}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 rounded-md bg-muted/50 px-3 py-2">
                <dt className="text-muted-foreground">db</dt>
                <dd className="font-mono font-medium">{state.data.db}</dd>
              </div>
            </dl>
          </div>
        )}

        {state.phase === "error" && (
          <div className="space-y-2" role="alert">
            <p className="font-medium text-destructive">
              API connection failed
            </p>
            <p className="break-words text-sm text-muted-foreground">
              {state.message}
            </p>
          </div>
        )}
      </section>

      <button
        type="button"
        onClick={retry}
        disabled={isLoading}
        className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isLoading ? "Checking..." : "Retry"}
      </button>
    </main>
  );
}
