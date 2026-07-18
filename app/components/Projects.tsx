"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Github, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Reveal from "./Reveal";

const projects = [
  {
    title: "Router Log Diagnosis Agent",
    description:
      "Agentic pipeline that filters router log noise, detects anomalies, and generates RAG-backed diagnoses; inspired by my VVDN internship work.",
    tags: ["FastAPI", "LangGraph", "Groq", "PostgreSQL", "pgvector", "Docker"],
    link: "https://github.com/shaurya10n/log-diagnosis-agent",
    image: "/assets/images/log.png",
  },
  {
    title: "Tennis Meetup Bot",
    description:
      "Discord bot automating match scheduling and player matching for 100+ users based on skill, location, and availability.",
    tags: ["Python", "Discord.py", "AWS", "DynamoDB", "Docker"],
    link: "https://github.com/shaurya10n/tennis-meetup-bot",
    image: "/assets/images/discord.png",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-28 md:px-12 md:py-36">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-14 max-w-2xl">
          <h2 className="font-heading mb-4 text-4xl font-bold tracking-tight md:text-6xl">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground">
            A showcase of my recent work and technical expertise.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.12}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-card/30 backdrop-blur-sm transition-colors hover:border-primary/35"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-t-3xl">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-55" />

                  <div className="absolute top-4 right-4 opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <Button
                      size="icon"
                      variant="secondary"
                      nativeButton={false}
                      render={
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} on GitHub`}
                        />
                      }
                      className="rounded-full bg-background/90 backdrop-blur-sm"
                    >
                      <Github className="size-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-7 md:p-8">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <h3 className="font-heading text-2xl font-bold tracking-tight">
                      {project.title}
                    </h3>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 text-muted-foreground transition-colors hover:text-primary"
                      aria-label="Open project"
                    >
                      <ArrowUpRight className="size-5" />
                    </a>
                  </div>

                  <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground md:text-base">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="rounded-full border-white/10 bg-secondary/50 font-mono text-[11px] tracking-wide text-steel"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
