
"use client";

import { createContext, useContext } from "react";

export interface BookmarkContextValue {
  savedTuitionIds: Set<string>;
  isLoading: boolean;
  isUpdating: (tuitionId: string) => boolean;
  toggleBookmark: (tuitionId: string) => Promise<void>;
}

export const BookmarkContext =
  createContext<BookmarkContextValue | null>(null);

export function useBookmarks(): BookmarkContextValue {
  const context = useContext(BookmarkContext);

  if (!context) {
    throw new Error(
      "useBookmarks must be used within a <BookmarkProvider>.",
    );
  }

  return context;
}
