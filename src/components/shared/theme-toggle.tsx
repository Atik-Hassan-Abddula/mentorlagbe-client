"use client";

import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "./theme-provider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="group size-9 overflow-hidden rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-50"
    >
      <span className="relative flex size-4 items-center justify-center">
        <Sun
          className="absolute size-4 rotate-0 scale-100 transition-all duration-500 ease-out group-hover:rotate-12 dark:-rotate-90 dark:scale-0"
          aria-hidden="true"
        />
        <Moon
          className="absolute size-4 rotate-90 scale-0 transition-all duration-500 ease-out dark:rotate-0 dark:scale-100 dark:group-hover:-rotate-12"
          aria-hidden="true"
        />
      </span>
    </Button>
  );
}
