"use client";

import { motion } from "framer-motion";
import Reveal from "../Reveal";

const moments = [
  {
    quote:
      "I come here on Sunday mornings before anyone is awake. The light, the bread, the silence — it's the part of my week I write back into the rest of it.",
    name: "Helena Marques",
    role: "Translator, regular since 2018",
    portrait: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80&auto=format&fit=crop",
    photo: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=900&q=80&auto=format&fit=crop",
  },
  {
    quote:
      "We chose Zelexto for our small wedding breakfast. The team made it feel like our own kitchen — soft music, no rush, food served with hands and eyes.",
    name: "Tomás & Inês",
    role: "From Porto",
    portrait: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=600&q=80&auto=format&fit=crop",
    photo: "https://images.unsplash.com/photo-1525193612562-0ec53b0e5d7c?w=900&q=80&auto=format&fit=crop",
  },
  {
    quote:
      "I write best in places that don't ask much of me. This corner table, near the window with the fig tree, has finished two of my novels.",
    name: "Olu Adekoya",
    role: "Novelist",
    portrait: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80&auto=format&fit=crop",
    photo: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=900&q=80&auto=format&fit=crop",
  },
];

export default function CustomerMoments() {
  return (
    <section className="relative surface-soft py-28 md:py-40">
      <div className="max-w-[1480px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="grid grid-cols-12 gap-x-10 mb-20 md:mb-28">
            <div className="col-span-12 lg:col-span-7">
              <p className="kicker mb-6">Quiet voices</p>
              <h2 className="editorial-heading text-[clamp(2.4rem,6vw,5.4rem)]">
                Mornings, told by the people{" "}
                <em className="editorial-italic text-[var(--accent)]">who lived them</em>.
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="space-y-32 md:space-y-44">
          {moments.map((m, i) => (
            <Moment key={i} moment={m} reverse={i % 2 === 1} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Moment({
  moment,
  reverse,
  index,
}: {
  moment: (typeof moments)[number];
  reverse: boolean;
  index: number;
}) {
  return (
    <Reveal>
      <div className="grid grid-cols-12 gap-y-10 gap-x-6 lg:gap-x-12 items-center">
        <div className={`col-span-12 lg:col-span-5 relative ${reverse ? "lg:order-2 lg:col-start-8" : ""}`}>
          <div className="relative aspect-[4/5] overflow-hidden">
            <img src={moment.photo} alt="" className="w-full h-full object-cover image-warm" />
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className={`absolute -bottom-8 ${reverse ? "-right-4 md:-right-10" : "-left-4 md:-left-10"} w-[44%] aspect-[3/4] overflow-hidden border-[6px] border-[var(--bg-soft)]`}
          >
            <img src={moment.portrait} alt={moment.name} className="w-full h-full object-cover image-warm" />
          </motion.div>
        </div>

        <div className={`col-span-12 lg:col-span-6 ${reverse ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"}`}>
          <p className="font-serif italic text-[var(--accent)] text-7xl leading-none mb-2 select-none">"</p>
          <p className="font-serif text-[clamp(1.5rem,2.6vw,2.4rem)] leading-[1.35] tracking-[-0.005em] mb-10 max-w-[640px]">
            {moment.quote}
          </p>
          <div className="flex items-center gap-4">
            <span className="w-10 h-px bg-[var(--fg)]" />
            <div>
              <p className="font-serif text-lg leading-tight">{moment.name}</p>
              <p className="text-[11px] tracking-[0.22em] uppercase text-subtle mt-1">{moment.role}</p>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
