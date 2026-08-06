"use client";

import Image from "next/image";

const interests = [
  {
    title: "Gym",
    desc: "Powerlifting and bodybuilding.",
    image: "/assets/images/gym.jpeg",
  },
  {
    title: "Hiking",
    desc: "Nature and new places.",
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
    <div className="space-y-section">
      <div className="space-y-loose">
        <h2 className="font-heading text-section font-semibold">About</h2>

        <div className="max-w-prose space-y-relaxed text-body text-foreground">
          <p>
            CS grad from the University of Michigan. Grew up between India, the
            UK, and South Africa, now based in the U.S.
          </p>
          <p>
            Most interested in systems that have to keep working after the
            demo.
          </p>
        </div>
      </div>

      <div className="space-y-relaxed">
        <h3 className="label-caps text-meta text-muted-foreground">
          Touching grass
        </h3>
        <div className="grid grid-cols-3 gap-normal sm:gap-relaxed">
          {interests.map((item) => (
            <div key={item.title} className="space-y-tight">
              <div className="relative aspect-[4/5] overflow-hidden rounded-md border border-border">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="space-y-tight">
                <p className="text-meta font-medium text-foreground">
                  {item.title}
                </p>
                <p className="text-micro text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
