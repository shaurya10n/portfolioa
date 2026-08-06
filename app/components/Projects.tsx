"use client";

import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Router Log Diagnosis Agent",
    link: "https://github.com/shaurya10n/log-diagnosis-agent",
    oneLiner: "Noisy router logs to grounded diagnoses",
    problem:
      "I built the production version at VVDN, triaging high-volume router logs that engineers had been reading by hand. That one runs on internal infrastructure. This is the same pipeline rebuilt from scratch on public tools.",
    approach:
      "A LangGraph pipeline classifies logs with a BERT model, filters ~98% of noise before any LLM call, then runs true anomalies through pgvector RAG over router manuals to generate a diagnosis.",
    stack: ["FastAPI", "LangGraph", "Groq", "PostgreSQL", "pgvector", "Docker"],
  },
  {
    title: "Tennis Meetup Bot",
    link: "https://github.com/shaurya10n/tennis-meetup-bot",
    oneLiner: "Matchmaking for a tennis scene that runs on group chats",
    problem:
      "My uncle plays tennis in Vancouver. The local scene runs entirely on group chats, so finding a match means scrolling for someone free, nearby, and roughly your level.",
    approach:
      "Built a Discord bot with slash-command onboarding and a multi-factor matching algorithm (skill, location, availability), backed by DynamoDB for persistence.",
    stack: ["Python", "Discord.py", "AWS", "DynamoDB", "Docker"],
  },
  {
    title: "ShopGPT",
    link: "https://github.com/shaurya10n/shopgpt",
    oneLiner: "Natural-language Amazon product discovery",
    problem:
      "Sophomore year I presented this at an AI club. Amazon search is keyword-first, so asking for a gaming monitor under $800 means fighting filters and opening a dozen tabs. This one is built from scratch to clone and run locally, taking plain English and returning ranked products with the constraints applied.",
    approach:
      "Built a Vite + React app where Groq turns chat into a search intent and price constraints, RapidAPI hits Amazon, and server-side refine logic enforces budgets before results hit the UI. API routes live as Vite middleware so secrets stay in .env, with favorites saved in localStorage.",
    stack: ["React", "Vite", "Groq", "RapidAPI", "Vitest"],
  },
];

function Label({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="label-caps text-meta text-muted-foreground">{children}</h4>
  );
}

export default function Projects() {
  return (
    <div>
      <div className="mb-section">
        <h2 className="font-heading text-section font-semibold">Projects</h2>
      </div>

      <div className="divide-y divide-border">
        {projects.map((project) => (
          <article
            key={project.title}
            className="space-y-loose py-section first:pt-0 last:pb-0"
          >
            <div className="flex items-start justify-between gap-normal">
              <div className="space-y-tight">
                <h3 className="font-heading text-title font-semibold">
                  {project.title}
                </h3>
                <p className="max-w-lg text-meta text-muted-foreground">
                  {project.oneLiner}
                </p>
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-tight text-meta font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Code
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>

            <div className="space-y-loose">
              <div className="space-y-snug">
                <Label>Problem</Label>
                <p className="max-w-prose text-body text-foreground">
                  {project.problem}
                </p>
              </div>
              <div className="space-y-snug">
                <Label>Approach</Label>
                <p className="max-w-prose text-body text-foreground">
                  {project.approach}
                </p>
              </div>
            </div>

            <p className="font-mono text-micro tracking-wide text-muted-foreground">
              {project.stack.join(" · ")}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
