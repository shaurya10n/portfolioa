"use client";

import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import Reveal from "./Reveal";

const experiences = [
  {
    company: "VVDN Technologies",
    role: "Software Engineer Intern (AI/ML)",
    date: "June 2025 – Aug 2025",
    logo: "/assets/images/vvdn.jpg",
    points: [
      <>
        Inherited existing log ingestion layer, taking primary responsibility
        for building processing microservices and{" "}
        <span className="font-semibold text-foreground">AI orchestration</span>
      </>,
      <>
        Built{" "}
        <span className="font-semibold text-foreground">agentic workflow</span>{" "}
        platform using{" "}
        <span className="font-semibold text-foreground">LangGraph</span> state
        machine with conditional routing to analyze router logs, reducing
        anomaly detection time from hours to minutes and accelerating issue
        diagnosis for engineers
      </>,
      <>
        Developed{" "}
        <span className="font-semibold text-foreground">RAG pipeline</span> with{" "}
        <span className="font-semibold text-foreground">
          PostgreSQL/pgvector
        </span>{" "}
        and{" "}
        <span className="font-semibold text-foreground">BERT classifier</span>{" "}
        (85% accuracy) for SQL-backed retrieval over router manuals and
        telemetry, filtering 98% of noisy logs before LLM calls, reducing
        manual triage by 45%, and lowering projected inference costs by an
        estimated $15K+/month
      </>,
      <>
        Designed{" "}
        <span className="font-semibold text-foreground">FastAPI</span>{" "}
        microservices deployed on{" "}
        <span className="font-semibold text-foreground">GCP Cloud Run</span> via{" "}
        <span className="font-semibold text-foreground">Docker</span>, using{" "}
        <span className="font-semibold text-foreground">GCP Pub/Sub</span> event
        queues and automated{" "}
        <span className="font-semibold text-foreground">CI/CD pipelines</span> to
        support scalable, real-time log processing
      </>,
    ],
  },
  {
    company: "College of Engineering — Michigan State University",
    role: "Undergraduate Research Intern (Data Engineering)",
    date: "May 2024 – Aug 2024",
    logo: "/assets/images/msu.png",
    points: [
      <>
        Built automated{" "}
        <span className="font-semibold text-foreground">Python</span> pipeline (
        <span className="font-semibold text-foreground">
          pandas, scikit-learn, openpyxl
        </span>
        ) processing spectroscopic Excel data with wavelength ratio analysis and
        peak detection, cutting processing time by 95% and reducing analysis
        from hours to minutes
      </>,
      <>
        Applied{" "}
        <span className="font-semibold text-foreground">K-means clustering</span>{" "}
        and{" "}
        <span className="font-semibold text-foreground">
          statistical analysis
        </span>{" "}
        (
        <span className="font-semibold text-foreground">SciPy, NumPy</span>) with
        interactive data visualizations to accelerate interpretation of
        biosensor experiments and improve identification of meaningful signal
        patterns
      </>,
    ],
  },
  {
    company: "Geniemode (Tech Startup)",
    role: "Software Engineer Intern (Fullstack)",
    date: "May 2023 – Aug 2023",
    logo: "/assets/images/geniemode.png",
    points: [
      "Collaborated with 6-person development team to enhance global supply chain platform serving 10+ enterprise clients, including Zara and H&M, by implementing 5+ features that streamlined client workflows and platform usability",
      <>
        Optimized backend operations with{" "}
        <span className="font-semibold text-foreground">Node.js</span> through
        database query improvements and caching strategies, reducing API
        response times by 40%; deployed on{" "}
        <span className="font-semibold text-foreground">AWS</span> to improve
        scalability and responsiveness for high-volume enterprise users
      </>,
      <>
        Implemented mobile order tracking interface using{" "}
        <span className="font-semibold text-foreground">React Native</span>,
        enabling clients to monitor live shipment status across 500+ daily
        orders and reducing dependency on manual status checks
      </>,
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative px-6 py-28 md:px-12 md:py-36">
      <div className="mx-auto max-w-4xl">
        <Reveal className="mb-14">
          <h2 className="font-heading mb-4 text-4xl font-bold tracking-tight md:text-6xl">
            Experience
          </h2>
          <p className="text-lg text-muted-foreground">
            My professional journey and achievements.
          </p>
        </Reveal>

        <div className="relative ml-3 space-y-0 border-l border-border py-2 pl-8 md:ml-6 md:pl-12">
          <div className="absolute top-0 left-0 h-full w-px overflow-hidden">
            <div className="h-full w-full origin-top bg-gradient-to-b from-primary via-primary/40 to-transparent" />
          </div>

          {experiences.map((exp, index) => (
            <Reveal key={exp.company} delay={index * 0.1} className="relative pb-14 last:pb-0">
              <div className="absolute -left-[41px] top-1 flex size-5 items-center justify-center rounded-full border border-primary/50 bg-background md:-left-[57px]">
                <div className="size-1.5 rounded-full bg-primary" />
              </div>

              <div className="flex flex-col gap-5 md:flex-row md:gap-6">
                <div className="relative size-12 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-secondary/50 md:size-14">
                  <Image
                    src={exp.logo}
                    alt={exp.company}
                    fill
                    className="object-contain p-1.5"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-heading text-xl font-bold tracking-tight text-foreground md:text-2xl">
                    {exp.role}
                  </h3>
                  <div className="mt-1.5 mb-5 flex flex-col gap-2 md:flex-row md:items-center md:gap-3">
                    <span className="font-medium text-foreground/80">
                      {exp.company}
                    </span>
                    <Badge
                      variant="outline"
                      className="w-fit rounded-full border-white/10 font-mono text-[11px] text-muted-foreground"
                    >
                      {exp.date}
                    </Badge>
                  </div>
                  <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                    {exp.points.map((point, i) => (
                      <li key={i} className="relative pl-4">
                        <span className="absolute top-[0.55em] left-0 size-1.5 rounded-full bg-primary/70" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
