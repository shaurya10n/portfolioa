"use client";

import { Github, Linkedin, Mail, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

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
    <footer className="relative px-6 pb-12 md:px-12">
      <div className="mx-auto max-w-7xl">
        <Separator className="mb-10 bg-border/80" />

        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <h3 className="font-heading text-xl font-bold tracking-tight">
              Shauryaveer Narwal
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              &copy; {currentYear} All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {socials.map(({ href, label, icon: Icon }) => (
              <Button
                key={label}
                variant="ghost"
                size="icon"
                nativeButton={false}
                render={
                  <a
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel={
                      href.startsWith("mailto")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    aria-label={label}
                  />
                }
                className="text-muted-foreground hover:text-primary"
              >
                <Icon className="size-5" />
              </Button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
