"use client";

import { useThemeContext } from "@/components/providers/theme-provider";

export function ThemeToggle() {
  const { theme, setTheme } = useThemeContext();

  return (
    <button
      type="button"
      data-testid="theme-toggle"
      className="rounded border px-3 py-2 text-sm"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label="Toggle theme"
    >
      {theme === "dark" ? "Light" : "Dark"}
    </button>
  );
}
