"use client";

import Image from "next/image";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import type { TabId } from "./types";

interface HeroProps {
  onNavigate: (tab: TabId) => void;
}

const currently = [
  "Just graduated CS from University of Michigan",
  "Building AI agents / backend systems",
  "Looking for new grad SWE roles",
];

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <div className="flex flex-col gap-7 sm:gap-8">
      <div className="flex items-center gap-5 sm:gap-6">
        <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl border border-border sm:size-28">
          <Image
            src="/assets/images/headshot.jpeg"
            alt="Shauryaveer Narwal"
            fill
            className="object-cover object-top"
            priority
          />
        </div>
        <div className="min-w-0 space-y-2">
          <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Shauryaveer Narwal
          </h1>
          <p className="flex flex-wrap items-center gap-2 text-[15px] text-muted-foreground sm:text-base">
            <span>CS Grad @ University of Michigan</span>
            <span className="relative inline-block size-4 shrink-0">
              <Image
                src="/assets/images/umich.png"
                alt=""
                fill
                className="object-contain"
              />
            </span>
          </p>
        </div>
      </div>

      <p className="max-w-xl text-[16px] leading-relaxed text-foreground/85">
        I build backend systems and AI tooling that cut through noise. The kind
        of automation that saves hours, not just minutes.
      </p>

      <div className="space-y-2.5">
        <h2 className="font-mono text-[11px] font-medium tracking-[0.12em] text-muted-foreground uppercase">
          Currently
        </h2>
        <ul className="space-y-1.5">
          {currently.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-[14px] text-foreground/80"
            >
              <span className="mt-[0.55em] size-1 shrink-0 rounded-full bg-foreground/40" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onNavigate("projects")}
          className="inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3 text-[13px] font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Projects
          <ArrowUpRight className="size-3.5 opacity-70" />
        </button>
        <a
          href="https://github.com/shaurya10n"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-3 text-[13px] font-medium text-foreground transition-colors hover:bg-secondary"
        >
          <Github className="size-3.5 opacity-60" />
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/shauryaveer-narwal"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-3 text-[13px] font-medium text-foreground transition-colors hover:bg-secondary"
        >
          <Linkedin className="size-3.5 opacity-60" />
          LinkedIn
        </a>
      </div>

      <div className="border-t border-border pt-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="font-mono text-[11px] font-medium tracking-[0.12em] text-muted-foreground uppercase">
            Featured
          </h2>
          <button
            type="button"
            onClick={() => onNavigate("projects")}
            className="inline-flex items-center gap-1 text-[12px] text-muted-foreground transition-colors hover:text-foreground"
          >
            All projects
            <ArrowUpRight className="size-3" />
          </button>
        </div>
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => onNavigate("projects")}
            className="group flex w-full items-stretch gap-3.5 text-left transition-opacity hover:opacity-90 sm:gap-4"
          >
            <div className="relative hidden aspect-[16/10] w-36 shrink-0 overflow-hidden rounded-md border border-border sm:block">
              <Image
                src="/assets/images/log.png"
                alt=""
                fill
                className="object-cover opacity-85 transition-opacity group-hover:opacity-100"
              />
            </div>
            <div className="min-w-0 flex-1 space-y-1.5 py-0.5">
              <p className="font-heading text-[15px] font-semibold tracking-tight">
                Router Log Diagnosis Agent
              </p>
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                Agentic pipeline that filters router log noise and produces
                RAG-backed diagnoses in minutes instead of hours.
              </p>
              <p className="font-mono text-[11px] tracking-wide text-muted-foreground/80">
                FastAPI · LangGraph · pgvector
              </p>
            </div>
          </button>
          <button
            type="button"
            onClick={() => onNavigate("projects")}
            className="group flex w-full items-stretch gap-3.5 text-left transition-opacity hover:opacity-90 sm:gap-4"
          >
            <div className="relative hidden aspect-[16/10] w-36 shrink-0 overflow-hidden rounded-md border border-border sm:block">
              <Image
                src="/assets/images/discord.png"
                alt=""
                fill
                className="object-cover opacity-85 transition-opacity group-hover:opacity-100"
              />
            </div>
            <div className="min-w-0 flex-1 space-y-1.5 py-0.5">
              <p className="font-heading text-[15px] font-semibold tracking-tight">
                Tennis Meetup Bot
              </p>
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                Discord matchmaking for 100+ players based on skill, location,
                and availability.
              </p>
              <p className="font-mono text-[11px] tracking-wide text-muted-foreground/80">
                Python · Discord.py · DynamoDB
              </p>
            </div>
          </button>
          <button
            type="button"
            onClick={() => onNavigate("projects")}
            className="group flex w-full items-stretch gap-3.5 text-left transition-opacity hover:opacity-90 sm:gap-4"
          >
            <div className="relative hidden aspect-[16/10] w-36 shrink-0 overflow-hidden rounded-md border border-border sm:block">
              <Image
                src="/assets/images/shopgpt.png"
                alt=""
                fill
                className="object-cover opacity-85 transition-opacity group-hover:opacity-100"
              />
            </div>
            <div className="min-w-0 flex-1 space-y-1.5 py-0.5">
              <p className="font-heading text-[15px] font-semibold tracking-tight">
                ShopGPT
              </p>
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                Recreation of a sophomore AI club project: natural-language
                Amazon product discovery with price constraints.
              </p>
              <p className="font-mono text-[11px] tracking-wide text-muted-foreground/80">
                React · Vite · Groq
              </p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
