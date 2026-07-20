"use client";

import Image from "next/image";

const experiences = [
  {
    company: "VVDN Technologies",
    role: "Software Engineer Intern (AI/ML)",
    date: "Jun to Aug 2025",
    logo: "/assets/images/vvdn.jpg",
    context:
      "Joined a team shipping tools for network engineers on high-volume router telemetry. Ingestion existed; usable signal did not.",
    challenge:
      "Noise drowned anomalies. Manual diagnosis took hours. Naive LLM calls would have been too slow and too expensive at production volume.",
    system:
      "Owned processing microservices and AI orchestration: LangGraph workflows, RAG over manuals/telemetry, BERT noise gate, FastAPI on GCP Cloud Run with Pub/Sub and Docker CI/CD.",
    metrics: [
      { value: "hrs → min", label: "Anomaly detection" },
      { value: "~98%", label: "Noise filtered" },
      { value: "~45%", label: "Less manual triage" },
      { value: "$15K+/mo", label: "Projected savings" },
    ],
  },
  {
    company: "College of Engineering, MSU",
    role: "Research Intern (Data Engineering)",
    date: "May to Aug 2024",
    logo: "/assets/images/msu.png",
    context:
      "Biosensor research group generating spectroscopic Excel datasets still analyzed largely by hand.",
    challenge:
      "Wavelength ratios and peak detection took hours per experiment, slowing what the sensors were actually saying.",
    system:
      "Python pipeline for spectroscopic processing, peak detection, K-means clustering, stats, and interactive visualizations.",
    metrics: [
      { value: "~95%", label: "Faster processing" },
      { value: "hrs → min", label: "Analysis time" },
      { value: "Auto", label: "Peak detection" },
    ],
  },
  {
    company: "Geniemode",
    role: "Software Engineer Intern (Fullstack)",
    date: "May to Aug 2023",
    logo: "/assets/images/geniemode.png",
    context:
      "Six-person eng team on a supply chain platform used by 10+ enterprise clients, including Zara and H&M.",
    challenge:
      "Slow APIs under load, clunky workflows, and no live shipment visibility without pinging ops.",
    system:
      "Shipped 5+ workflow features, optimized Node.js queries/caching, and built a React Native order-tracking interface.",
    metrics: [
      { value: "~40%", label: "Faster APIs" },
      { value: "500+", label: "Daily orders tracked" },
      { value: "5+", label: "Features shipped" },
    ],
  },
];

export default function Experience() {
  return (
    <div>
      <div className="mb-8 space-y-1">
        <h2 className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
          Experience
        </h2>
        <p className="text-[14px] text-muted-foreground">
          Context, constraints, systems shipped, measurable impact.
        </p>
      </div>

      <div className="relative">
        <div
          aria-hidden
          className="absolute top-3 bottom-3 left-[19px] w-px bg-border sm:left-[23px]"
        />

        {experiences.map((exp) => (
          <article key={exp.company} className="relative pb-12 last:pb-0">
            <div className="flex gap-4 sm:gap-5">
              <div className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-background sm:size-12">
                <div className="relative size-6 overflow-hidden rounded-md sm:size-7">
                  <Image
                    src={exp.logo}
                    alt=""
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="min-w-0 flex-1 space-y-5 pt-1">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                    <h3 className="font-heading text-[16px] font-semibold tracking-tight sm:text-[17px]">
                      {exp.role}
                    </h3>
                    <span className="font-mono text-[11px] tracking-wide text-muted-foreground">
                      {exp.date}
                    </span>
                  </div>
                  <p className="text-[13px] text-muted-foreground">
                    {exp.company}
                  </p>
                </div>

                <div className="space-y-4">
                  {(
                    [
                      ["Context", exp.context],
                      ["Challenge", exp.challenge],
                      ["System built", exp.system],
                    ] as const
                  ).map(([label, text], i) => (
                    <div
                      key={label}
                      className="grid gap-1 sm:grid-cols-[7.5rem_1fr] sm:gap-4"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-muted-foreground/70">
                          0{i + 1}
                        </span>
                        <span className="font-mono text-[11px] font-medium tracking-[0.1em] text-muted-foreground uppercase">
                          {label}
                        </span>
                      </div>
                      <p className="text-[13px] leading-relaxed text-foreground/80">
                        {text}
                      </p>
                    </div>
                  ))}

                  <div className="grid gap-2 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-muted-foreground/70">
                        04
                      </span>
                      <span className="font-mono text-[11px] font-medium tracking-[0.1em] text-muted-foreground uppercase">
                        Impact
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
                      {exp.metrics.map((metric) => (
                        <div key={metric.label} className="space-y-0.5">
                          <p className="font-heading text-base font-semibold tracking-tight text-foreground">
                            {metric.value}
                          </p>
                          <p className="text-[11px] leading-snug text-muted-foreground">
                            {metric.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
