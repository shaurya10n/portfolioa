import type { Metadata } from "next";
import { Fraunces, Source_Sans_3, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "./components/ThemeProvider";
import "./globals.css";

/*
 * Fraunces is the display face. SOFT and WONK are deliberately NOT shipped:
 * both default to 0 — the low-softness, low-wonk cut we want — so carrying the
 * axes would only add delta data. `opsz` stays so the browser optically sizes
 * headings automatically via the default `font-optical-sizing: auto`.
 */
const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shauryaveer Narwal",
  description:
    "Backend systems and AI tooling. Mostly the unglamorous infrastructure between a model and something useful.",
};

/*
 * Inline so first paint is correct before React hydrates.
 * SOURCE OF TRUTH #3 of 3 — must match the :root block in app/globals.css and
 * darkVars / lightVars in app/components/ThemeProvider.tsx exactly.
 */
const themeInitScript = `(() => {
  const dark = {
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
  const light = {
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
  try {
    const stored = localStorage.getItem("theme");
    const theme = stored === "light" || stored === "dark" ? stored : "dark";
    const root = document.documentElement;
    const vars = theme === "dark" ? dark : light;
    for (const [k, v] of Object.entries(vars)) root.style.setProperty(k, v);
    root.dataset.theme = theme;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
  } catch (e) {
    const root = document.documentElement;
    for (const [k, v] of Object.entries(dark)) root.style.setProperty(k, v);
    root.dataset.theme = "dark";
    root.classList.add("dark");
    root.style.colorScheme = "dark";
  }
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className="dark"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${fraunces.variable} ${sourceSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
