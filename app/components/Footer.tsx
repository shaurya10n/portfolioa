"use client";

import { Github, Linkedin, Mail, Instagram } from "lucide-react";

const socials = [
  {
    href: "https://github.com/shaurya10n",
    label: "GitHub",
    icon: Github,
  },
  {
    href: "https://linkedin.com/in/shauryaveer-narwal",
    label: "LinkedIn",
    icon: Linkedin,
  },
  {
    href: "https://www.instagram.com/shaurya.narwal/",
    label: "Instagram",
    icon: Instagram,
  },
  {
    href: "mailto:shauryan@umich.edu",
    label: "Email",
    icon: Mail,
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border/80">
      <div className="mx-auto flex max-w-3xl flex-col items-start justify-between gap-4 px-5 py-6 sm:flex-row sm:items-center sm:px-6">
        <p className="text-[13px] text-muted-foreground">
          © {currentYear} Shauryaveer Narwal
        </p>
        <div className="flex items-center gap-1">
          {socials.map(({ href, label, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel={
                href.startsWith("mailto") ? undefined : "noopener noreferrer"
              }
              aria-label={label}
              className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <Icon className="size-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
