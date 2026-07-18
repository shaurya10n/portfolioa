"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

const links = [
  { name: "Home", href: "#home" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "About", href: "#about" },
];

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12">
        <Link
          href="#home"
          className="font-heading text-lg font-bold tracking-tight text-foreground transition-colors hover:text-primary"
        >
          SN
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Button
              key={link.name}
              variant="ghost"
              size="sm"
              nativeButton={false}
              render={<Link href={link.href} />}
              className="text-xs uppercase tracking-[0.15em] text-muted-foreground hover:text-foreground"
            >
              {link.name}
            </Button>
          ))}
        </div>

        <Sheet>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="Open menu"
              />
            }
          >
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent
            side="right"
            className="border-border bg-background/95 backdrop-blur-xl"
          >
            <SheetHeader>
              <SheetTitle className="font-heading text-left text-2xl font-bold tracking-tight">
                Menu
              </SheetTitle>
            </SheetHeader>
            <Separator className="my-2" />
            <div className="flex flex-col gap-2 px-4 pb-8">
              {links.map((link) => (
                <SheetClose
                  key={link.name}
                  nativeButton={false}
                  render={
                    <Link
                      href={link.href}
                      className="font-heading rounded-lg px-3 py-3 text-2xl font-semibold tracking-tight text-foreground transition-colors hover:bg-muted hover:text-primary"
                    />
                  }
                >
                  {link.name}
                </SheetClose>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
