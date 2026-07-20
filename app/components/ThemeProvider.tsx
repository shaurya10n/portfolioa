"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

type Theme = "dark" | "light";

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);
const STORAGE_KEY = "theme";

const darkVars: Record<string, string> = {
  "--background": "oklch(0.15 0.015 255)",
  "--foreground": "oklch(0.94 0.01 250)",
  "--card": "oklch(0.18 0.018 255)",
  "--card-foreground": "oklch(0.94 0.01 250)",
  "--popover": "oklch(0.17 0.016 255)",
  "--popover-foreground": "oklch(0.94 0.01 250)",
  "--primary": "oklch(0.92 0.01 250)",
  "--primary-foreground": "oklch(0.18 0.02 255)",
  "--secondary": "oklch(0.22 0.02 255)",
  "--secondary-foreground": "oklch(0.92 0.01 250)",
  "--muted": "oklch(0.22 0.018 255)",
  "--muted-foreground": "oklch(0.68 0.02 250)",
  "--accent": "oklch(0.24 0.02 255)",
  "--accent-foreground": "oklch(0.94 0.01 250)",
  "--destructive": "oklch(0.65 0.18 25)",
  "--border": "oklch(0.85 0.02 250 / 14%)",
  "--input": "oklch(0.85 0.02 250 / 16%)",
  "--ring": "oklch(0.7 0.04 250)",
};

const lightVars: Record<string, string> = {
  "--background": "oklch(0.985 0.004 250)",
  "--foreground": "oklch(0.22 0.02 260)",
  "--card": "oklch(1 0 0)",
  "--card-foreground": "oklch(0.22 0.02 260)",
  "--popover": "oklch(1 0 0)",
  "--popover-foreground": "oklch(0.22 0.02 260)",
  "--primary": "oklch(0.28 0.04 255)",
  "--primary-foreground": "oklch(0.99 0.002 250)",
  "--secondary": "oklch(0.96 0.008 250)",
  "--secondary-foreground": "oklch(0.28 0.03 255)",
  "--muted": "oklch(0.955 0.006 250)",
  "--muted-foreground": "oklch(0.48 0.02 255)",
  "--accent": "oklch(0.95 0.01 250)",
  "--accent-foreground": "oklch(0.24 0.03 255)",
  "--destructive": "oklch(0.55 0.2 25)",
  "--border": "oklch(0.9 0.01 255)",
  "--input": "oklch(0.9 0.01 255)",
  "--ring": "oklch(0.45 0.05 255)",
};

export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  const vars = theme === "dark" ? darkVars : lightVars;

  for (const [key, value] of Object.entries(vars)) {
    root.style.setProperty(key, value);
  }

  root.dataset.theme = theme;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
}

function readStoredTheme(): Theme {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    /* ignore */
  }
  return "dark";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const next = readStoredTheme();
    setTheme(next);
    applyTheme(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* ignore */
      }
      applyTheme(next);
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return ctx;
}
