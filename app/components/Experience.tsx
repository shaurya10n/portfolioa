"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const experiences = [
  {
    company: "VVDN Technologies",
    role: "Software Engineer Intern (AI/ML)",
    date: "June 2025 – Aug 2025",
    logo: "/assets/images/vvdn.jpg",
    points: [
      <>
        Inherited existing log ingestion layer, taking primary responsibility for building processing microservices and <span className="font-bold text-white">AI orchestration</span>
      </>,
      <>
        Built <span className="font-bold text-white">agentic workflow</span> platform using <span className="font-bold text-white">LangGraph</span> state machine with conditional routing to analyze router logs, reducing anomaly detection time from hours to minutes and accelerating issue diagnosis for engineers
      </>,
      <>
        Developed <span className="font-bold text-white">RAG pipeline</span> with <span className="font-bold text-white">PostgreSQL/pgvector</span> and <span className="font-bold text-white">BERT classifier</span> (85% accuracy) for SQL-backed retrieval over router manuals and telemetry, filtering 98% of noisy logs before LLM calls, reducing manual triage by 45%, and lowering projected inference costs by an estimated $15K+/month
      </>,
      <>
        Designed <span className="font-bold text-white">FastAPI</span> microservices deployed on <span className="font-bold text-white">GCP Cloud Run</span> via <span className="font-bold text-white">Docker</span>, using <span className="font-bold text-white">GCP Pub/Sub</span> event queues and automated <span className="font-bold text-white">CI/CD pipelines</span> to support scalable, real-time log processing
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
        Built automated <span className="font-bold text-white">Python</span> pipeline (<span className="font-bold text-white">pandas, scikit-learn, openpyxl</span>) processing spectroscopic Excel data with wavelength ratio analysis and peak detection, cutting processing time by 95% and reducing analysis from hours to minutes
      </>,
      <>
        Applied <span className="font-bold text-white">K-means clustering</span> and <span className="font-bold text-white">statistical analysis</span> (<span className="font-bold text-white">SciPy, NumPy</span>) with interactive data visualizations to accelerate interpretation of biosensor experiments and improve identification of meaningful signal patterns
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
        Optimized backend operations with <span className="font-bold text-white">Node.js</span> through database query improvements and caching strategies, reducing API response times by 40%; deployed on <span className="font-bold text-white">AWS</span> to improve scalability and responsiveness for high-volume enterprise users
      </>,
      <>
        Implemented mobile order tracking interface using <span className="font-bold text-white">React Native</span>, enabling clients to monitor live shipment status across 500+ daily orders and reducing dependency on manual status checks
      </>,
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-32 px-6 md:px-12 bg-[#050505]">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tighter">
            Experience
          </h2>
          <p className="text-gray-400 text-lg">
            My professional journey and achievements.
          </p>
        </motion.div>

        <div className="space-y-12 relative border-l border-white/10 ml-3 md:ml-8 pl-8 md:pl-12 py-4">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[41px] md:-left-[59px] top-0 w-5 h-5 bg-[#050505] border border-white/30 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full" />
              </div>

              <div className="flex flex-col md:flex-row gap-6 mb-4">
                <div className="relative w-12 h-12 md:w-16 md:h-16 flex-shrink-0 rounded-xl overflow-hidden bg-white/5 border border-white/10">
                  <Image
                    src={exp.logo}
                    alt={exp.company}
                    fill
                    className="object-contain p-1"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                  <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-3 text-gray-400 mb-4">
                    <span className="font-medium text-white/80">
                      {exp.company}
                    </span>
                    <span className="hidden md:block">•</span>
                    <span className="text-sm border border-white/10 px-2 py-0.5 rounded-full inline-block w-fit">
                      {exp.date}
                    </span>
                  </div>
                  <ul className="space-y-2 text-gray-400 list-disc list-outside ml-4">
                    {exp.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
