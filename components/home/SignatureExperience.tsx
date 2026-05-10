"use client";

import { motion } from "framer-motion";
import Reveal from "../Reveal";

const blocks = [
  {
    no: "01",
    title: "Handcrafted coffee",
    word: "ritual",
    body: "Beans rested for fourteen days, ground to order, poured by hand. We measure every cup in seconds, not in noise. The result is a flavour that arrives quietly, then stays.",
    img: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=1100&q=80&auto=format&fit=crop",
    note: "Single origin, weekly rotation",
  },
  {
    no: "02",
    title: "Fresh bakery",
    word: "warmth",
    body: "Our bakers begin at four-thirty in the morning, when the city is still asleep. Sourdough proved overnight, butter folded by hand, almond cream stirred slowly. Bread that remembers it was made.",
    img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1100&q=80&auto=format&fit=crop",
    note: "Wood-fired, small batch",
    reverse: true,
  },
  {
    no: "03",
    title: "Quiet atmosphere",
    word: "stillness",
    body: "Soft music chosen on vinyl, gentle conversation, the patient hum of an espresso machine. We design the volume of the room as carefully as the menu.",
    img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1100&q=80&auto=format&fit=crop",
    note: "Reading hours 3 — 5pm",
  },
  {
    no: "04",
    title: "Community space",
    word: "company",
    body: "Long shared tables, an open library, room for journals and laptops both. A doorway where regulars are remembered and new faces find their corner.",
    img: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=1100&q=80&auto=format&fit=crop",
    note: "Open to all, every day",
    reverse: true,
  },
];

export default function SignatureExperience() {
  return (
    <section className="relative py-28 md:py-40 lg:py-48">
      <div className="max-w-[1480px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="grid grid-cols-12 gap-x-10 mb-24 md:mb-36">
            <div className="col-span-12 lg:col-span-4">
              <p className="kicker mb-6">The Signature Experience</p>
            </div>
            <div className="col-span-12 lg:col-span-8">
              <h2 className="editorial-heading text-[clamp(2.2rem,5.4vw,4.6rem)]">
                Four small <em className="editorial-italic text-[var(--accent)]">rituals</em> we
                practice every day, written into the texture of the cafe.
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="space-y-32 md:space-y-44">
          {blocks.map((b, i) => (
            <Block key={i} {...b} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Block({
  no,
  title,
  word,
  body,
  img,
  note,
  reverse,
  index,
}: {
  no: string;
  title: string;
  word: string;
  body: string;
  img: string;
  note: string;
  reverse?: boolean;
  index: number;
}) {
  return (
    <Reveal delay={0.05}>
      <div className={`grid grid-cols-12 gap-y-10 gap-x-6 lg:gap-x-14 items-center ${reverse ? "" : ""}`}>
        <div className={`col-span-12 lg:col-span-7 ${reverse ? "lg:order-2 lg:col-start-6" : ""} relative`}>
          <motion.div
            whileHover={{ scale: 1.015 }}
            transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative aspect-[5/4] overflow-hidden"
          >
            <img src={img} alt={title} className="w-full h-full object-cover image-warm" />
          </motion.div>

          <div className={`absolute ${reverse ? "left-0" : "right-0"} -bottom-6 md:-bottom-10 surface-elevated px-5 py-3 border border-[var(--line)] hidden md:block`}>
            <p className="text-[10px] tracking-[0.32em] uppercase text-subtle">{note}</p>
          </div>

          <div className={`absolute ${reverse ? "-right-2 md:-right-4" : "-left-2 md:-left-4"} top-4 md:top-6 font-serif italic text-7xl md:text-9xl text-[var(--accent-soft)]/40 select-none pointer-events-none`}>
            {no}
          </div>
        </div>

        <div className={`col-span-12 lg:col-span-5 ${reverse ? "lg:order-1 lg:col-start-1 lg:row-start-1" : ""}`}>
          <p className="kicker mb-5">{`Chapter ${no}`}</p>
          <h3 className="editorial-heading text-[clamp(2rem,4vw,3.4rem)] mb-7">
            {title.split(" ").slice(0, -1).join(" ")}{" "}
            <em className="editorial-italic text-[var(--accent)]">{title.split(" ").slice(-1)}</em>
          </h3>
          <p className="text-[16px] leading-[1.85] text-muted max-w-[460px] mb-8">{body}</p>
          <div className="flex items-center gap-3">
            <span className="font-script text-2xl text-[var(--accent)]">— {word}</span>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
