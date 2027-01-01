"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? resolvedTheme === "dark" : false;

  const handleToggle = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      onClick={handleToggle}
      className="relative inline-flex h-8 w-[58px] shrink-0 cursor-pointer items-center rounded-full border border-rw-border-strong bg-rw-tint p-0.5 transition-colors hover:bg-rw-border dark:border-white/20 dark:bg-white/15 dark:hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rw-band dark:focus-visible:outline-rw-lime"
    >
      <span
        aria-hidden="true"
        className={`flex h-6 w-6 items-center justify-center rounded-full shadow-sm transition-transform duration-200 ease-out ${
          isDark
            ? "translate-x-[28px] bg-rw-lime text-rw-on-bright"
            : "translate-x-0 bg-rw-band text-white"
        }`}
      >
        {isDark ? (
          <Moon className="h-3.5 w-3.5 stroke-[2.4]" />
        ) : (
          <Sun className="h-3.5 w-3.5 stroke-[2.4]" />
        )}
      </span>
    </button>
  );
}
