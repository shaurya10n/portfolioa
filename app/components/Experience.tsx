"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

/*
 * All three logo files are opaque light squares, so they sit on a white chip
 * rather than floating on the page background. They also carry very different
 * internal padding — the marks fill 92% / 46% / 100% of their canvases — so
 * each gets a scale that lands its mark at roughly the same optical size.
 * Fix the source assets and these all become scale-100.
 */
const experiences = [
  {
    company: "VVDN Technologies",
    role: "Software Engineer Intern (AI/ML)",
    date: "Jun to Aug 2025",
    logo: "/assets/images/vvdn.jpg",
    logoScale: "scale-75",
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
    logoScale: "scale-[1.35]",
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
    /* Its artwork is already a circle inscribed in the square — let it fill
       the chip rather than float inside it. Slight overscale avoids a white
       antialiasing sliver at the rim. */
    logoScale: "scale-105",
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
      <div className="mb-section space-y-tight">
        <h2 className="font-heading text-section font-semibold">Experience</h2>
        <p className="text-meta text-muted-foreground">
          Three internships. Each one had a bottleneck somebody was working
          around by hand.
        </p>
      </div>

      <div className="relative">
        <div
          aria-hidden
          className="absolute top-snug bottom-snug left-[19px] w-px bg-border sm:left-[23px]"
        />

        {experiences.map((exp) => (
          <article key={exp.company} className="relative pb-section last:pb-0">
            <div className="flex gap-normal sm:gap-relaxed">
              <div className="relative z-10 size-10 shrink-0 overflow-hidden rounded-full border border-border bg-white sm:size-12">
                <Image
                  src={exp.logo}
                  alt=""
                  fill
                  sizes="48px"
                  className={cn("object-contain", exp.logoScale)}
                />
              </div>

              <div className="min-w-0 flex-1 space-y-loose">
                <div className="space-y-tight">
                  <div className="flex flex-wrap items-baseline gap-x-snug gap-y-tight">
                    <h3 className="font-heading text-title font-semibold">
                      {exp.role}
                    </h3>
                    <span className="text-meta text-muted-foreground">
                      {exp.date}
                    </span>
                  </div>
                  <p className="text-meta text-muted-foreground">
                    {exp.company}
                  </p>
                </div>

                <div className="space-y-relaxed">
                  {(
                    [
                      ["Context", exp.context],
                      ["Challenge", exp.challenge],
                      ["System built", exp.system],
                    ] as const
                  ).map(([label, text], i) => (
                    <div
                      key={label}
                      className="grid gap-snug sm:grid-cols-[7.5rem_1fr] sm:gap-relaxed"
                    >
                      <div className="flex items-center gap-tight">
                        <span className="text-micro tabular-nums text-muted-foreground">
                          0{i + 1}
                        </span>
                        <span className="label-caps text-meta text-muted-foreground">
                          {label}
                        </span>
                      </div>
                      <p className="max-w-prose text-body text-foreground">
                        {text}
                      </p>
                    </div>
                  ))}

                  <div className="grid gap-snug sm:grid-cols-[7.5rem_1fr] sm:gap-relaxed">
                    <div className="flex items-center gap-tight">
                      <span className="text-micro tabular-nums text-muted-foreground">
                        04
                      </span>
                      <span className="label-caps text-meta text-muted-foreground">
                        Impact
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-relaxed sm:grid-cols-4">
                      {exp.metrics.map((metric) => (
                        <div key={metric.label} className="space-y-tight">
                          <p className="font-heading text-body font-semibold text-foreground">
                            {metric.value}
                          </p>
                          <p className="text-micro text-muted-foreground">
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
