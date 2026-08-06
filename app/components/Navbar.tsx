"use client";

import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { TABS, type TabId } from "./types";
import { useTheme } from "./ThemeProvider";

interface NavbarProps {
  active: TabId;
  onChange: (tab: TabId) => void;
}

export default function Navbar({ active, onChange }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const select = (tab: TabId) => {
    onChange(tab);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto grid h-14 max-w-3xl grid-cols-[1fr_auto_1fr] items-center px-normal sm:px-relaxed">
        <button
          type="button"
          onClick={() => select("home")}
          className="font-heading justify-self-start text-meta font-semibold tracking-tight text-foreground transition-opacity hover:opacity-70"
        >
          SN
        </button>

        <nav className="hidden items-center gap-tight sm:flex" aria-label="Primary">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => select(tab.id)}
              className={cn(
                "rounded-md px-snug py-tight text-meta transition-colors",
                active === tab.id
                  ? "font-semibold text-foreground"
                  : "font-normal text-muted-foreground hover:text-foreground"
              )}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="col-start-3 flex items-center justify-end gap-tight">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            {theme === "dark" ? (
              <Sun className="size-4" />
            ) : (
              <Moon className="size-4" />
            )}
          </button>

          <button
            type="button"
            className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground sm:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="border-t border-border px-normal py-snug sm:hidden"
          aria-label="Mobile"
        >
          <div className="mx-auto flex max-w-3xl flex-col gap-tight">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => select(tab.id)}
                className={cn(
                  "rounded-md px-snug py-tight text-left text-body transition-colors",
                  active === tab.id
                    ? "font-semibold text-foreground"
                    : "font-normal text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
