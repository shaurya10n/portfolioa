import type { Metadata } from "next";
import { Outfit, Source_Sans_3, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "./components/ThemeProvider";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
  title: "Shauryaveer Narwal | Portfolio",
  description:
    "CS New Grad @ University of Michigan. Backend, AI infrastructure, and systems that actually help people.",
};

/* Inline so first paint is dark before React hydrates. Mirrors ThemeProvider tokens. */
const themeInitScript = `(() => {
  const dark = {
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
  const light = {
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
        className={`${outfit.variable} ${sourceSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
