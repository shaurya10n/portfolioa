"use client";

import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Router Log Diagnosis Agent",
    link: "https://github.com/shaurya10n/log-diagnosis-agent",
    oneLiner: "Noisy router logs to grounded diagnoses",
    problem:
      "At VVDN, I worked on a system that triaged high-volume router logs, filtering noise and flagging real anomalies for engineers instead of manual inspection. This project is a simplified personal recreation of that pipeline, built from scratch with public tools.",
    approach:
      "A LangGraph pipeline classifies logs with a BERT model, filters ~98% of noise before any LLM call, then runs true anomalies through pgvector RAG over router manuals to generate a diagnosis.",
    stack: ["FastAPI", "LangGraph", "Groq", "PostgreSQL", "pgvector", "Docker"],
  },
  {
    title: "Tennis Meetup Bot",
    link: "https://github.com/shaurya10n/tennis-meetup-bot",
    oneLiner: "Discord matchmaking without the group-chat chaos",
    problem:
      "My uncle in Vancouver kept struggling to find tennis matches because his local community ran entirely on group chats, no structured way to see who was free, what skill level they played, or where.",
    approach:
      "Built a Discord bot with slash-command onboarding and a multi-factor matching algorithm (skill, location, availability), backed by DynamoDB for persistence.",
    stack: ["Python", "Discord.py", "AWS", "DynamoDB", "Docker"],
  },
  {
    title: "ShopGPT",
    link: "https://github.com/shaurya10n/shopgpt",
    oneLiner: "Natural-language Amazon product discovery",
    problem:
      "This is a recreation of a sophomore-year project I presented at an AI club. Amazon search is keyword-first, so asking for something like a gaming monitor under $800 usually means fighting filters and opening a dozen tabs. I wanted a local clone-and-run assistant that takes plain English and returns ranked products with constraints already applied.",
    approach:
      "Built a Vite + React app where Groq turns chat into a search intent and price constraints, RapidAPI hits Amazon, and server-side refine logic enforces budgets before results hit the UI. API routes live as Vite middleware so secrets stay in .env, with favorites saved in localStorage.",
    stack: ["React", "Vite", "Groq", "RapidAPI", "Vitest"],
  },
];

function Label({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="font-mono text-[11px] font-medium tracking-[0.12em] text-muted-foreground uppercase">
      {children}
    </h4>
  );
}

export default function Projects() {
  return (
    <div>
      <div className="mb-8">
        <h2 className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
          Projects
        </h2>
      </div>

      <div className="divide-y divide-border">
        {projects.map((project) => (
          <article key={project.title} className="space-y-9 py-10 first:pt-0 last:pb-0">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <h3 className="font-heading text-lg font-semibold tracking-tight sm:text-xl">
                  {project.title}
                </h3>
                <p className="max-w-lg text-[14px] leading-relaxed text-muted-foreground">
                  {project.oneLiner}
                </p>
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex shrink-0 items-center gap-1 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Code
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>

            <div className="space-y-5">
              <div className="space-y-2">
                <Label>Problem</Label>
                <p className="text-[14px] leading-relaxed text-foreground/80">
                  {project.problem}
                </p>
              </div>
              <div className="space-y-2">
                <Label>Approach</Label>
                <p className="text-[14px] leading-relaxed text-foreground/80">
                  {project.approach}
                </p>
              </div>
            </div>

            <p className="font-mono text-[11px] tracking-wide text-muted-foreground">
              {project.stack.join(" · ")}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
