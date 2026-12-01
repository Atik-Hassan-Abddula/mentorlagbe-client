"use client";

// Temporary development-only connectivity check. Remove after the backend
// health endpoint has been verified from the client.

import { useEffect, useState } from "react";
import { apiRequest } from "@/services/api";

type HealthResponse = {
  status: unknown;
  db: unknown;
};

type HealthState =
  | { phase: "loading" }
  | { phase: "success"; data: HealthResponse }
  | { phase: "error"; message: string };

function formatHealthValue(value: unknown): string {
  if (value === undefined || value === null) {
    return "not reported";
  }

  if (typeof value === "string") {
    return value;
  }

  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }

  return JSON.stringify(value) ?? "not reported";
}

export default function ApiHealthPage() {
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
          setState({
            phase: "error",
            message: error instanceof Error ? error.message : "Unknown error",
          });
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
        setState({
          phase: "error",
          message: error instanceof Error ? error.message : "Unknown error",
        });
      });
  }

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-16 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">
        Backend health check
      </h1>
      <p className="text-sm text-muted-foreground">
        Temporary connectivity test for <code>GET /health</code>.
      </p>

      {state.phase === "loading" && (
        <p className="text-sm text-muted-foreground" role="status">
          Checking backend...
        </p>
      )}

      {state.phase === "success" && (
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 rounded-lg border border-border bg-card px-4 py-3 text-left text-sm">
          <dt className="font-medium">status</dt>
          <dd className="font-mono">{formatHealthValue(state.data.status)}</dd>
          <dt className="font-medium">db</dt>
          <dd className="font-mono">{formatHealthValue(state.data.db)}</dd>
        </dl>
      )}

      {state.phase === "error" && (
        <div
          className="flex max-w-md flex-col items-center gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm"
          role="alert"
        >
          <p className="font-medium text-destructive">
            Could not reach the backend.
          </p>
          <p className="text-muted-foreground">{state.message}</p>
          <p className="text-muted-foreground">
            Check that <code>NEXT_PUBLIC_API_URL</code> is set and the backend
            is running.
          </p>
          <button
            type="button"
            onClick={retry}
            className="mt-1 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Retry
          </button>
        </div>
      )}
    </main>
  );
}
