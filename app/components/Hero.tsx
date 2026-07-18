"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import MagneticButton from "./MagneticButton";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pt-24 pb-16 md:px-12"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="z-10 space-y-6 md:space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease }}
            className="space-y-5 md:space-y-0"
          >
            {/* Mobile-only circular headshot above name */}
            <div className="relative mx-auto size-44 overflow-hidden rounded-full border border-white/15 sm:size-48 md:hidden">
              <Image
                src="/assets/images/Headshot.png"
                alt="Shauryaveer Narwal"
                fill
                className="object-cover object-top"
                priority
              />
            </div>

            <h1 className="font-heading text-center text-4xl leading-[0.95] font-extrabold tracking-tight sm:text-5xl md:text-left md:text-7xl lg:text-8xl">
              Shauryaveer
              <br />
              <span className="text-muted-foreground">Narwal</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease }}
            className="flex items-center justify-center gap-3 text-lg text-steel md:justify-start md:text-xl"
          >
            <p>CS New Grad @ UofM</p>
            <div className="relative h-7 w-7 shrink-0">
              <Image
                src="/assets/images/umich.png"
                alt="University of Michigan"
                fill
                className="object-contain"
              />
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease }}
            className="mx-auto max-w-lg text-center text-base leading-relaxed text-muted-foreground md:mx-0 md:text-left md:text-lg"
          >
            I spend hours building automation tools just to save a few minutes
            of manual work. Big fan of building cool things, AI (where it
            actually makes sense), and clean code.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease }}
            className="flex justify-center md:justify-start"
          >
            <MagneticButton className="group rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground hover:bg-primary/90">
              <a href="#projects" className="inline-flex items-center gap-2">
                View My Work
                <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Desktop-only large portrait */}
        <div className="relative hidden h-[600px] items-center justify-center md:flex">
          <div className="absolute top-1/2 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease }}
            whileHover={{ y: -8 }}
            className="group relative aspect-[4/5] w-96"
          >
            <div className="relative h-full w-full overflow-hidden rounded-[2.5rem] border border-white/10">
              <Image
                src="/assets/images/Headshot.png"
                alt="Shauryaveer Narwal"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
