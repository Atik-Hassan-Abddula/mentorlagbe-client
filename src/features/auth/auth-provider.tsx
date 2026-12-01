"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { authClient } from "@/lib/auth-client";
import { ApiError, apiRequest } from "@/services/api";
import { AuthContext } from "./auth-context";
import type { AuthContextValue, AuthUser } from "./types";

type TokenResponse = {
  token: string;
  user: AuthUser;
};

type TokenState =
  | { status: "idle" }
  | { status: "ready"; requestKey: string; token: string; user: AuthUser }
  | { status: "error"; requestKey: string; message: string };

type InFlightTokenRequest = {
  requestKey: string;
  promise: Promise<TokenResponse>;
};

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Unknown error";
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const {
    data: session,
    isPending: isSessionPending,
    error: sessionError,
    refetch,
  } = authClient.useSession();

  // The Better Auth session is the source of truth. The session id changes
  // when the user signs in again, so it also guards against reusing a stale
  // application JWT from a previous session.
  const sessionKey =
    session?.session?.id ?? session?.user?.id ?? null;

  const [tokenState, setTokenState] = useState<TokenState>({ status: "idle" });
  const [retryCount, setRetryCount] = useState(0);
  const requestedKeyRef = useRef<string | null>(null);
  const inFlightTokenRef = useRef<InFlightTokenRequest | null>(null);
  const readyTokenRef = useRef<{
    requestKey: string;
    token: string;
    user: AuthUser;
  } | null>(null);

  const requestKey = sessionKey ? `${sessionKey}:${retryCount}` : null;

  const exchangeToken = useCallback((targetKey: string): Promise<TokenResponse> => {
    if (readyTokenRef.current?.requestKey === targetKey) {
      return Promise.resolve({
        token: readyTokenRef.current.token,
        user: readyTokenRef.current.user,
      });
    }

    if (inFlightTokenRef.current?.requestKey === targetKey) {
      return inFlightTokenRef.current.promise;
    }

    requestedKeyRef.current = targetKey;

    const promise = apiRequest<TokenResponse>("/api/auth/token", {
      credentials: "include",
      cache: "no-store",
    })
      .then((data) => {
        readyTokenRef.current = {
          requestKey: targetKey,
          token: data.token,
          user: data.user,
        };
        setTokenState({
          status: "ready",
          requestKey: targetKey,
          token: data.token,
          user: data.user,
        });
        return data;
      })
      .finally(() => {
        if (inFlightTokenRef.current?.requestKey === targetKey) {
          inFlightTokenRef.current = null;
        }
      });

    inFlightTokenRef.current = { requestKey: targetKey, promise };
    return promise;
  }, []);

  useEffect(() => {
    if (!sessionKey || !requestKey) {
      requestedKeyRef.current = null;
      inFlightTokenRef.current = null;
      readyTokenRef.current = null;
      return;
    }

    // One token request per session key. This also prevents loops when the
    // session hook re-renders or re-fetches the same session.
    if (requestedKeyRef.current === requestKey) {
      return;
    }

    let cancelled = false;

    exchangeToken(requestKey).catch((error: unknown) => {
      if (cancelled) {
        return;
      }

      if (requestedKeyRef.current === requestKey) {
        requestedKeyRef.current = null;
      }

      setTokenState({
        status: "error",
        requestKey,
        message: getErrorMessage(error),
      });

      // The session cookie was rejected or expired even though the client
      // still had cached session data. Re-check it so the UI can sign out.
      if (error instanceof ApiError && error.status === 401) {
        void refetch();
      }
    });

    return () => {
      cancelled = true;
    };
  }, [exchangeToken, refetch, requestKey, sessionKey]);

  const refresh = useCallback(() => {
    requestedKeyRef.current = null;
    inFlightTokenRef.current = null;
    readyTokenRef.current = null;
    setRetryCount((count) => count + 1);
    void refetch();
  }, [refetch]);

  const logout = useCallback(async () => {
    const result = await authClient.signOut();

    // Better Auth resolves with `{ error }` instead of throwing by default.
    // Leave in-memory auth state intact if server sign-out failed.
    if (result?.error) {
      throw new ApiError(
        result.error.message || "Could not invalidate the session.",
        result.error.status ?? 500,
      );
    }

    requestedKeyRef.current = null;
    inFlightTokenRef.current = null;
    readyTokenRef.current = null;
    setTokenState({ status: "idle" });
  }, []);

  const syncSession = useCallback(async (): Promise<AuthUser | null> => {
    const { data, error: sessionLookupError } = await authClient.getSession({
      fetchOptions: { cache: "no-store" },
    });

    if (sessionLookupError || !data?.session?.id) {
      requestedKeyRef.current = null;
      inFlightTokenRef.current = null;
      readyTokenRef.current = null;
      setTokenState({ status: "idle" });
      void refetch();
      return null;
    }

    const targetKey = `${data.session.id}:${retryCount}`;
    const tokenData = await exchangeToken(targetKey);

    await refetch();

    return tokenData.user;
  }, [exchangeToken, refetch, retryCount]);

  const setAuthenticatedUser = useCallback(
    async (token: string, user: AuthUser): Promise<boolean> => {
      // Signup sets the Better Auth cookie and returns the application JWT in
      // the same response. Verify the cookie-backed session before adopting
      // that JWT so the in-memory user cannot outlive or mismatch the session.
      if (typeof token !== "string" || token.trim().length === 0) {
        requestedKeyRef.current = null;
        inFlightTokenRef.current = null;
        readyTokenRef.current = null;
        setTokenState({ status: "idle" });
        void refetch();
        return false;
      }

      const { data, error: sessionLookupError } = await authClient.getSession({
        fetchOptions: { cache: "no-store" },
      });

      const emailMatches =
        data?.user?.email?.trim().toLowerCase() ===
        user.email.trim().toLowerCase();

      if (sessionLookupError || !data?.session?.id || !emailMatches) {
        requestedKeyRef.current = null;
        inFlightTokenRef.current = null;
        readyTokenRef.current = null;
        setTokenState({ status: "idle" });
        void refetch();
        return false;
      }

      const targetKey = `${data.session.id}:${retryCount}`;
      requestedKeyRef.current = targetKey;
      inFlightTokenRef.current = null;
      readyTokenRef.current = { requestKey: targetKey, token, user };
      setTokenState({ status: "ready", requestKey: targetKey, token, user });

      // Bring useSession in sync with the cookie that signup just created.
      // The effect above will see this request key and skip a duplicate
      // /api/auth/token call.
      await refetch();

      return true;
    },
    [refetch, retryCount],
  );

  const tokenMatches = tokenState.status !== "idle" && tokenState.requestKey === requestKey;
  const hasSession = sessionKey !== null;

  const tokenUser =
    tokenState.status === "ready" && tokenMatches ? tokenState.user : null;
  const sessionImage = session?.user?.image ?? null;
  const user = useMemo<AuthUser | null>(() => {
    if (!tokenUser) {
      return null;
    }

    return {
      ...tokenUser,
      image: tokenUser.image ?? sessionImage,
    };
  }, [sessionImage, tokenUser]);
  const token = tokenState.status === "ready" && tokenMatches ? tokenState.token : null;
  const tokenError =
    tokenState.status === "error" && tokenMatches ? tokenState.message : null;
  const error =
    tokenError ??
    (!hasSession && sessionError
      ? "Could not load the authentication session."
      : null);

  const isLoading = isSessionPending || (hasSession && !tokenMatches);
  const isAuthenticated =
    hasSession && token !== null && token.length > 0 && user !== null;

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      role: user?.role ?? null,
      token,
      isAuthenticated,
      isLoading,
      error,
      refresh,
      logout,
      syncSession,
      setAuthenticatedUser,
    }),
    [
      user,
      token,
      isAuthenticated,
      isLoading,
      error,
      refresh,
      logout,
      syncSession,
      setAuthenticatedUser,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
