
"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { useAuth } from "@/features/auth/use-auth";
import {
  addBookmark,
  getBookmarks,
  removeBookmark,
} from "./api";
import { BookmarkContext } from "./bookmark-context";

interface BookmarkProviderProps {
  children: ReactNode;
}

export function BookmarkProvider({
  children,
}: BookmarkProviderProps) {
  const { token, role, isLoading: isAuthLoading } = useAuth();

  const [savedTuitionIds, setSavedTuitionIds] = useState<Set<string>>(
    () => new Set(),
  );

  const [isLoading, setIsLoading] = useState(false);

  const [updatingIds, setUpdatingIds] = useState<Set<string>>(
    () => new Set(),
  );

  const updatingIdsRef = useRef<Set<string>>(new Set());

  // একই token-এর চলমান request পুনরায় ব্যবহার করবে।
  const bookmarksRequestRef = useRef<
    Map<string, ReturnType<typeof getBookmarks>>
  >(new Map());

  useEffect(() => {
    let cancelled = false;

    if (isAuthLoading) {
      return () => {
        cancelled = true;
      };
    }

    if (!token || role !== "student") {
      setSavedTuitionIds(new Set());
      setIsLoading(false);

      return () => {
        cancelled = true;
      };
    }

    const accessToken = token;

    async function loadBookmarks() {
      setIsLoading(true);

      let request = bookmarksRequestRef.current.get(accessToken);

      if (!request) {
        request = getBookmarks(accessToken);
        bookmarksRequestRef.current.set(accessToken, request);
      }

      try {
        const response = await request;

        if (!cancelled) {
          setSavedTuitionIds(
            new Set(response.data.map((tuition) => tuition._id)),
          );
        }
      } catch (error) {
        if (!cancelled) {
          console.error("Failed to load bookmarks:", error);
        }
      } finally {
        if (bookmarksRequestRef.current.get(accessToken) === request) {
          bookmarksRequestRef.current.delete(accessToken);
        }

        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadBookmarks();

    return () => {
      cancelled = true;
    };
  }, [token, role, isAuthLoading]);

  const toggleBookmark = useCallback(
    async (tuitionId: string) => {
      if (!token || role !== "student") return;

      if (updatingIdsRef.current.has(tuitionId)) return;

      updatingIdsRef.current.add(tuitionId);
      setUpdatingIds(new Set(updatingIdsRef.current));

      const wasSaved = savedTuitionIds.has(tuitionId);

      try {
        if (wasSaved) {
          await removeBookmark(tuitionId, token);

          setSavedTuitionIds((previous) => {
            const next = new Set(previous);
            next.delete(tuitionId);
            return next;
          });
        } else {
          await addBookmark(tuitionId, token);

          setSavedTuitionIds((previous) => {
            const next = new Set(previous);
            next.add(tuitionId);
            return next;
          });
        }
      } finally {
        updatingIdsRef.current.delete(tuitionId);
        setUpdatingIds(new Set(updatingIdsRef.current));
      }
    },
    [token, role, savedTuitionIds],
  );

  const value = useMemo(
    () => ({
      savedTuitionIds,
      isLoading,
      isUpdating: (tuitionId: string) => updatingIds.has(tuitionId),
      toggleBookmark,
    }),
    [savedTuitionIds, isLoading, updatingIds, toggleBookmark],
  );

  return (
    <BookmarkContext.Provider value={value}>
      {children}
    </BookmarkContext.Provider>
  );
}
