"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Reveal from "../Reveal";

export default function StoryPage() {
  return (
    <div>
      <Cover />
      <Philosophy />
      <Timeline />
      <CraftRow />
      <PeopleRow />
      <Closing />
    </div>
  );
}

function Cover() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);

  return (
    <section ref={ref} className="pt-36 md:pt-44 pb-20 md:pb-28">
      <div className="max-w-[1480px] mx-auto px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10 items-end">
          <div className="col-span-12 lg:col-span-7">
            <p className="kicker mb-8">Our story — written in mornings</p>
            <h1 className="editorial-heading text-[clamp(2.6rem,7.5vw,7rem)]">
              We began with a small <em className="editorial-italic text-[var(--accent)]">question</em>:
              what would a cafe feel like if no one had to rush?
            </h1>
            <p className="mt-10 max-w-[520px] text-[17px] leading-[1.85] text-muted">
              Zelexto opened in the spring of 2014 on Linden Lane, in a building that used to keep the neighbourhood's letters. We left the wood, polished the floor, and hung a single warm bulb over the bar.
            </p>
          </div>
          <motion.div style={{ y }} className="col-span-12 lg:col-span-5 mt-12 lg:mt-0 relative">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=1200&q=85&auto=format&fit=crop"
                alt="Cafe interior, warm light"
                className="w-full h-full object-cover image-warm"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden md:block surface-elevated px-5 py-3 border border-[var(--line)]">
              <p className="font-script text-2xl text-[var(--accent)] leading-none">est. 2014</p>
              <p className="text-[10px] tracking-[0.32em] uppercase text-subtle mt-1.5">Linden Lane</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section className="surface-soft py-28 md:py-40">
      <div className="max-w-[1480px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="grid grid-cols-12 gap-x-10">
            <div className="col-span-12 lg:col-span-4">
              <p className="kicker mb-6">The philosophy</p>
              <p className="font-script text-3xl text-[var(--accent)] mt-8">slow on purpose.</p>
            </div>
            <div className="col-span-12 lg:col-span-7 lg:col-start-6 mt-8 lg:mt-0">
              <p className="font-serif text-[clamp(1.6rem,2.4vw,2.4rem)] leading-[1.45] tracking-[-0.005em]">
                We believe a cafe is not only a place to drink coffee. It is a small invitation to stop, to listen, and to sit with someone — yourself most of all.
              </p>
              <p className="mt-12 text-[16px] leading-[1.85] text-muted max-w-[600px]">
                That belief shapes every decision we make. The kind of cup we use. The angle of the light. The volume of the music. We do less, more carefully — and we let the room breathe.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-24 md:mt-32 grid grid-cols-12 gap-x-10 gap-y-12">
          {[
            { word: "Slowness", body: "We measure ourselves in seconds, not in trends. Drinks served by hand, plates that arrive in their own time." },
            { word: "Material", body: "Wood, linen, clay, paper. We buy fewer things, and only when made well — by people we can name." },
            { word: "Hospitality", body: "A welcome that doesn't perform. Quiet eyes, warm tone, a corner kept for the regulars and the new." },
          ].map((p, i) => (
            <Reveal key={i} delay={i * 0.08} className="col-span-12 md:col-span-4">
              <div className="border-t border-[var(--fg)] pt-6">
                <p className="font-serif italic text-[var(--accent)] text-3xl mb-4">{p.word}</p>
                <p className="text-muted text-[15px] leading-[1.85]">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  const items = [
    { year: "2014", title: "A door opens", body: "Eight tables, one espresso machine, and a hand-written board of three drinks. Linden Lane begins." },
    { year: "2017", title: "The bakery joins", body: "We bring Inês into the kitchen. The ovens light at four-thirty for the first time and have not stopped since." },
    { year: "2019", title: "The garden seats", body: "We open the back wall to the courtyard. Fig tree, stone tiles, six tables under the sky." },
    { year: "2022", title: "Reading hours", body: "Three to five every afternoon, music down, conversation soft, a basket of books by the door." },
    { year: "2025", title: "Eleven slow years", body: "The same wooden floor, slightly more polished. Roughly the same staff. Many more friends." },
  ];

  return (
    <section className="py-28 md:py-40">
      <div className="max-w-[1480px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="grid grid-cols-12 gap-x-10 mb-16 md:mb-24">
            <div className="col-span-12 lg:col-span-7">
              <p className="kicker mb-6">A timeline, written gently</p>
              <h2 className="editorial-heading text-[clamp(2.2rem,5.4vw,4.4rem)]">
                Eleven years, told in five quiet <em className="editorial-italic text-[var(--accent)]">marks</em>.
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="space-y-14 md:space-y-20">
          {items.map((it, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10 items-baseline border-t border-[var(--line-soft)] pt-8 md:pt-12">
                <div className="col-span-3 md:col-span-2">
                  <p className="font-serif text-[clamp(2rem,4.5vw,3.8rem)] tracking-[-0.02em] text-[var(--accent)]/70">{it.year}</p>
                </div>
                <div className="col-span-9 md:col-span-5">
                  <h3 className="font-serif text-[clamp(1.6rem,3vw,2.4rem)] leading-tight">{it.title}</h3>
                </div>
                <div className="col-span-12 md:col-span-5 mt-4 md:mt-0">
                  <p className="text-muted text-[15px] leading-[1.85] max-w-[480px]">{it.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CraftRow() {
  return (
    <section className="py-28 md:py-40">
      <div className="max-w-[1480px] mx-auto px-6 md:px-10 lg:px-14 space-y-32 md:space-y-44">
        <Reveal>
          <div className="grid grid-cols-12 gap-x-6 lg:gap-x-12 gap-y-10 items-center">
            <div className="col-span-12 lg:col-span-7">
              <div className="aspect-[5/4] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=1200&q=85&auto=format&fit=crop"
                  alt="Hand pouring coffee"
                  className="w-full h-full object-cover image-warm"
                />
              </div>
            </div>
            <div className="col-span-12 lg:col-span-5">
              <p className="kicker mb-5">Handcraft, not theatre</p>
              <h3 className="editorial-heading text-[clamp(1.8rem,3.4vw,2.8rem)] mb-6">
                Each cup is made by a hand that <em className="editorial-italic text-[var(--accent)]">remembers</em> yours.
              </h3>
              <p className="text-muted text-[16px] leading-[1.85] max-w-[460px]">
                We do not chase perfect. We chase honest — beans rested fourteen days, water at the right temperature, milk steamed without violence. The drink is small and quiet, and the better for it.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-12 gap-x-6 lg:gap-x-12 gap-y-10 items-center">
            <div className="col-span-12 lg:col-span-5 lg:order-1">
              <p className="kicker mb-5">A neighbourhood, not an audience</p>
              <h3 className="editorial-heading text-[clamp(1.8rem,3.4vw,2.8rem)] mb-6">
                We learn names slowly. We forget them slowly{" "}
                <em className="editorial-italic text-[var(--accent)]">too</em>.
              </h3>
              <p className="text-muted text-[16px] leading-[1.85] max-w-[460px]">
                Our community is small on purpose. Long tables for shared conversation, quiet corners for journals and lovers and laptops alike. Twice a season we host a slow supper — fifteen seats, always one empty for whoever needs it.
              </p>
            </div>
            <div className="col-span-12 lg:col-span-7 lg:order-2 lg:col-start-6">
              <div className="aspect-[5/4] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=1200&q=85&auto=format&fit=crop"
                  alt="Long shared table"
                  className="w-full h-full object-cover image-warm"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PeopleRow() {
  const team = [
    { name: "Mateus", role: "Head barista", img: "https://images.unsplash.com/photo-1539571696857-5a6c2cdb1410?w=700&q=85&auto=format&fit=crop" },
    { name: "Inês", role: "Head baker", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=700&q=85&auto=format&fit=crop" },
    { name: "Andre", role: "Kitchen", img: "https://images.unsplash.com/photo-1559548331-f9cb98001426?w=700&q=85&auto=format&fit=crop" },
    { name: "Sofia", role: "Drinks lead", img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=700&q=85&auto=format&fit=crop" },
  ];

  return (
    <section className="surface-soft py-28 md:py-40">
      <div className="max-w-[1480px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="grid grid-cols-12 gap-x-10 mb-16 md:mb-20">
            <div className="col-span-12 lg:col-span-7">
              <p className="kicker mb-6">The hands behind the hearth</p>
              <h2 className="editorial-heading text-[clamp(2.2rem,5.4vw,4.4rem)]">
                A small team, kept{" "}
                <em className="editorial-italic text-[var(--accent)]">close</em>.
              </h2>
            </div>
            <div className="col-span-12 lg:col-span-4 lg:col-start-9 mt-6 lg:mt-0">
              <p className="text-muted text-[15px] leading-[1.85]">
                Most of us have been here longer than the menu has. We grow a little, slowly, and only when someone joins who already feels like family.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {team.map((p, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <figure className="group">
                <div className={`relative aspect-[3/4] overflow-hidden ${i % 2 === 1 ? "md:translate-y-10" : ""}`}>
                  <img
                    src={p.img}
                    alt={p.name}
                    className="w-full h-full object-cover image-warm transition-transform duration-[1400ms] group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="mt-4">
                  <p className="font-serif text-xl">{p.name}</p>
                  <p className="text-[11px] tracking-[0.22em] uppercase text-subtle mt-1">{p.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="py-28 md:py-40">
      <div className="max-w-[1480px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="grid grid-cols-12 gap-x-10 items-end">
            <div className="col-span-12 lg:col-span-8">
              <h2 className="editorial-heading text-[clamp(2rem,5vw,4.2rem)]">
                Come find your{" "}
                <em className="editorial-italic text-[var(--accent)]">corner</em>{" "}
                of the room.
              </h2>
            </div>
            <div className="col-span-12 lg:col-span-3 lg:col-start-10 mt-10 lg:mt-0 flex flex-col gap-4">
              <Link href="/reservation" className="btn-primary justify-center">
                Reserve a table
              </Link>
              <Link href="/menu" className="btn-ghost justify-center">
                See the menu
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
