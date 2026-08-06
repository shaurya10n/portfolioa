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

/*
 * SOURCE OF TRUTH #2 of 3. These values must match the :root block in
 * app/globals.css and the anti-FOUC script string in app/layout.tsx exactly.
 */
const darkVars: Record<string, string> = {
  "--background": "oklch(0.15 0.008 80)",
  "--foreground": "oklch(0.94 0.006 80)",
  "--card": "oklch(0.18 0.009 80)",
  "--card-foreground": "oklch(0.94 0.006 80)",
  "--popover": "oklch(0.17 0.008 80)",
  "--popover-foreground": "oklch(0.94 0.006 80)",
  "--primary": "oklch(0.92 0.006 80)",
  "--primary-foreground": "oklch(0.18 0.01 80)",
  "--secondary": "oklch(0.22 0.01 80)",
  "--secondary-foreground": "oklch(0.92 0.006 80)",
  "--muted": "oklch(0.22 0.009 80)",
  "--muted-foreground": "oklch(0.76 0.012 80)",
  "--accent": "oklch(0.24 0.01 80)",
  "--accent-foreground": "oklch(0.94 0.006 80)",
  "--destructive": "oklch(0.65 0.18 25)",
  "--border": "oklch(0.85 0.012 80 / 14%)",
  "--input": "oklch(0.85 0.012 80 / 16%)",
  "--ring": "oklch(0.78 0.03 80)",
};

const lightVars: Record<string, string> = {
  "--background": "oklch(0.985 0.004 80)",
  "--foreground": "oklch(0.22 0.012 80)",
  "--card": "oklch(1 0 0)",
  "--card-foreground": "oklch(0.22 0.012 80)",
  "--popover": "oklch(1 0 0)",
  "--popover-foreground": "oklch(0.22 0.012 80)",
  "--primary": "oklch(0.26 0.018 80)",
  "--primary-foreground": "oklch(0.99 0.002 80)",
  "--secondary": "oklch(0.955 0.008 80)",
  "--secondary-foreground": "oklch(0.26 0.015 80)",
  "--muted": "oklch(0.95 0.007 80)",
  "--muted-foreground": "oklch(0.44 0.015 80)",
  "--accent": "oklch(0.94 0.01 80)",
  "--accent-foreground": "oklch(0.24 0.015 80)",
  "--destructive": "oklch(0.55 0.2 25)",
  "--border": "oklch(0.89 0.008 80)",
  "--input": "oklch(0.89 0.008 80)",
  "--ring": "oklch(0.42 0.03 80)",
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
