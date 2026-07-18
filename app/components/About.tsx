"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Reveal from "./Reveal";

const interests = [
  {
    title: "Gym",
    desc: "I do powerlifting and bodybuilding for fun",
    image: "/assets/images/gym.jpeg",
  },
  {
    title: "Hiking",
    desc: "Love nature and exploring new places",
    image: "/assets/images/hike.jpeg",
  },
  {
    title: "Snowboarding",
    desc: "I'm bad :( Trying to get better at this",
    image: "/assets/images/snowboard.jpeg",
  },
];

export default function About() {
  return (
    <section id="about" className="relative px-6 py-28 md:px-12 md:py-36">
      <div className="mx-auto grid max-w-7xl items-start gap-16 md:grid-cols-2">
        <Reveal className="space-y-8">
          <div>
            <h2 className="font-heading mb-4 text-4xl font-bold tracking-tight md:text-6xl">
              About Me
            </h2>
            <p className="text-lg text-muted-foreground italic">
              &ldquo;one must imagine sisyphus happy&rdquo;
            </p>
          </div>

          <div className="space-y-5 text-base leading-relaxed text-foreground/80 md:text-lg">
            <p>
              I&apos;m a recent computer science graduate from the University of
              Michigan (Go Blue!). I&apos;ve lived in India, the UK, and South
              Africa, and now I&apos;m based in the U.S.
            </p>

            <p>
              I&apos;m looking for new grad software engineering roles where I
              can use AI to solve real-world problems (ideally building things
              that are actually useful, not just better ad targeting).
            </p>

            <p>
              Outside of tech, I love lifting weights, hiking, and slowly
              getting better at snowboarding. One of my goals for 2026 is to
              read more, and right now I&apos;m working through <em>Dune</em> by
              Frank Herbert; super excited for the third movie. I am also
              learning to play the piano - just learned canon in d!
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="space-y-6">
          <h3 className="font-heading text-2xl font-bold tracking-tight">
            Touching Grass
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {interests.map((item, index) => (
              <motion.div
                key={item.title}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 ${
                  index === 2
                    ? "sm:col-span-2 aspect-[16/9] sm:aspect-[2/1]"
                    : ""
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                  <h4 className="font-heading text-xl font-bold text-foreground">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
