"use client";

import { useCallback, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { isNetworkError } from "./auth-errors";
import { showLogoutErrorToast, showLogoutSuccessToast } from "./auth-toast";
import { useAuth } from "./use-auth";

export function useLogout() {
  const router = useRouter();
  const { logout } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const pendingRef = useRef(false);

  const handleLogout = useCallback(async () => {
    if (pendingRef.current) {
      return;
    }

    pendingRef.current = true;
    setIsLoggingOut(true);

    try {
      await logout();
      showLogoutSuccessToast();
      router.push("/login");
    } catch (error: unknown) {
      const description = isNetworkError(error)
        ? "Unable to connect to the server. Please try again."
        : "Could not sign you out right now. Please try again.";
      showLogoutErrorToast(description);
    } finally {
      pendingRef.current = false;
      setIsLoggingOut(false);
    }
  }, [logout, router]);

  return { handleLogout, isLoggingOut };
}
