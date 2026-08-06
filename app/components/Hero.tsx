"use client";

import Image from "next/image";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import type { TabId } from "./types";

interface HeroProps {
  onNavigate: (tab: TabId) => void;
}

const currently = [
  "Joined a very early-stage startup working on cloud automation and AI. Stealth for now.",
  "Reading Dune ahead of the third movie.",
  "Learning piano. Canon in D is done, now working on River Flows in You.",
];

const featured = [
  {
    title: "Router Log Diagnosis Agent",
    image: "/assets/images/log.png",
    description:
      "Agentic pipeline that filters router log noise and produces RAG-backed diagnoses in minutes instead of hours.",
    stack: "FastAPI · LangGraph · pgvector",
  },
  {
    title: "Tennis Meetup Bot",
    image: "/assets/images/discord.png",
    description:
      "Discord matchmaking for 100+ players based on skill, location, and availability.",
    stack: "Python · Discord.py · DynamoDB",
  },
  {
    title: "ShopGPT",
    image: "/assets/images/shopgpt.png",
    description:
      "Plain-English Amazon search that applies the price constraints before results reach the UI.",
    stack: "React · Vite · Groq",
  },
];

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <div className="flex flex-col gap-loose">
      <div className="flex items-center gap-normal sm:gap-relaxed">
        <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl border border-border sm:size-28">
          <Image
            src="/assets/images/headshot.jpeg"
            alt="Shauryaveer Narwal"
            fill
            className="object-cover object-top"
            priority
          />
        </div>
        <div className="min-w-0 space-y-tight">
          <h1 className="font-heading text-section font-semibold sm:text-display">
            Shauryaveer Narwal
          </h1>
          <p className="flex flex-wrap items-center gap-tight text-meta text-muted-foreground">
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

      <p className="max-w-prose text-body text-foreground">
        Backend systems and AI tooling. Mostly the unglamorous infrastructure
        between a model and something useful.
      </p>

      <div className="space-y-snug">
        <h2 className="label-caps text-meta text-muted-foreground">
          Currently
        </h2>
        <ul className="space-y-snug">
          {currently.map((item) => (
            <li
              key={item}
              className="flex items-start gap-snug text-meta text-foreground"
            >
              <span className="mt-[0.6em] size-1 shrink-0 rounded-full bg-muted-foreground" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap gap-tight">
        <button
          type="button"
          onClick={() => onNavigate("projects")}
          className="inline-flex h-8 items-center gap-tight rounded-md bg-primary px-snug text-meta font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Projects
          <ArrowUpRight className="size-3.5" />
        </button>
        <a
          href="https://github.com/shaurya10n"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-8 items-center gap-tight rounded-md border border-border px-snug text-meta font-medium text-foreground transition-colors hover:bg-secondary"
        >
          <Github className="size-3.5" />
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/shauryaveer-narwal"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-8 items-center gap-tight rounded-md border border-border px-snug text-meta font-medium text-foreground transition-colors hover:bg-secondary"
        >
          <Linkedin className="size-3.5" />
          LinkedIn
        </a>
      </div>

      <div className="border-t border-border pt-loose">
        <div className="mb-relaxed flex items-center justify-between gap-snug">
          <h2 className="label-caps text-meta text-muted-foreground">
            Featured
          </h2>
          <button
            type="button"
            onClick={() => onNavigate("projects")}
            className="inline-flex items-center gap-tight text-micro text-muted-foreground transition-colors hover:text-foreground"
          >
            All projects
            <ArrowUpRight className="size-3" />
          </button>
        </div>
        <div className="space-y-relaxed">
          {featured.map((project) => (
            <button
              key={project.title}
              type="button"
              onClick={() => onNavigate("projects")}
              className="group flex w-full items-stretch gap-normal text-left transition-opacity hover:opacity-80"
            >
              <div className="relative hidden aspect-[16/10] w-36 shrink-0 overflow-hidden rounded-md border border-border sm:block">
                <Image
                  src={project.image}
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1 space-y-tight">
                <p className="font-heading text-body font-semibold tracking-tight">
                  {project.title}
                </p>
                <p className="text-meta text-muted-foreground">
                  {project.description}
                </p>
                <p className="font-mono text-micro tracking-wide text-muted-foreground">
                  {project.stack}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
