"use client";

import Image from "next/image";

const interests = [
  {
    title: "Gym",
    desc: "Powerlifting and bodybuilding for fun",
    image: "/assets/images/gym.jpeg",
  },
  {
    title: "Hiking",
    desc: "Nature and new places",
    image: "/assets/images/hike.jpeg",
  },
  {
    title: "Snowboarding",
    desc: "Still bad. Getting better.",
    image: "/assets/images/snowboard.jpeg",
  },
];

export default function About() {
  return (
    <div className="space-y-10">
      <div className="space-y-5">
        <div className="space-y-2">
          <h2 className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
            About
          </h2>
          <p className="text-[15px] text-muted-foreground italic">
            &ldquo;one must imagine sisyphus happy&rdquo;
          </p>
        </div>

        <div className="max-w-xl space-y-4 text-[15px] leading-relaxed text-foreground/80">
          <p>
            Recent CS grad from the University of Michigan (Go Blue!). Grew up
            across India, the UK, and South Africa, and I&apos;m now based in
            the U.S.
          </p>
          <p>
            Looking for new grad software roles where AI solves real problems.
            Useful systems, not just better ad targeting.
          </p>
          <p>
            Outside of tech: lifting, hiking, and slowly improving at
            snowboarding. Reading <em>Dune</em> this year (excited for the third
            movie), and learning piano. Just picked up Canon in D.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="font-mono text-[11px] font-medium tracking-[0.12em] text-muted-foreground uppercase">
          Touching grass
        </h3>
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
          {interests.map((item) => (
            <div key={item.title} className="group space-y-2">
              <div className="relative aspect-[4/5] overflow-hidden rounded-md border border-border">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                />
              </div>
              <div>
                <p className="text-[13px] font-medium text-foreground/90">
                  {item.title}
                </p>
                <p className="text-[12px] leading-snug text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
