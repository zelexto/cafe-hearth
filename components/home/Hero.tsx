"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yA = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const yB = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const yC = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.4]);

  return (
    <section ref={ref} className="relative pt-32 md:pt-40 lg:pt-48 pb-20 md:pb-28 overflow-hidden">
      <div className="max-w-[1480px] mx-auto px-6 md:px-10 lg:px-14 relative">
        <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10 items-start">
          <motion.div style={{ opacity }} className="col-span-12 lg:col-span-7 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="flex items-center gap-3 mb-10"
            >
              <span className="kicker">A slow living cafe</span>
              <span className="divider-line" />
              <span className="kicker">Est. 2014</span>
            </motion.div>

            <h1 className="editorial-heading text-[clamp(2.8rem,8vw,7.5rem)] tracking-[-0.025em]">
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, delay: 0.15, ease: [0.2, 0.8, 0.2, 1] }}
                className="block"
              >
                Coffee crafted
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, delay: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
                className="block"
              >
                for <em className="editorial-italic text-[var(--accent)]">slow</em> mornings.
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.65 }}
              className="mt-12 max-w-[440px] text-[17px] leading-[1.7] text-muted"
            >
              A calm, light-soaked space designed for unhurried conversations,
              gentle company, and the kind of coffee you stay an extra hour for.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.8 }}
              className="mt-12 flex flex-col sm:flex-row gap-4"
            >
              <Link href="/menu" className="btn-primary">
                Explore the menu
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
              <Link href="/reservation" className="btn-ghost">
                Reserve a table
                <ArrowDownRight size={15} strokeWidth={1.5} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.1 }}
              className="mt-20 hidden lg:flex items-center gap-10"
            >
              <div>
                <p className="font-serif text-3xl mb-1">11<span className="text-[var(--accent)]">+</span></p>
                <p className="text-[11px] tracking-[0.22em] uppercase text-subtle">Years brewing</p>
              </div>
              <div className="w-px h-10 bg-[var(--line)]" />
              <div>
                <p className="font-serif text-3xl mb-1">3<span className="text-[var(--accent)]">+</span></p>
                <p className="text-[11px] tracking-[0.22em] uppercase text-subtle">Single origins</p>
              </div>
              <div className="w-px h-10 bg-[var(--line)]" />
              <div>
                <p className="font-serif text-3xl mb-1">04:30</p>
                <p className="text-[11px] tracking-[0.22em] uppercase text-subtle">Bakers begin</p>
              </div>
            </motion.div>
          </motion.div>

          <div className="col-span-12 lg:col-span-5 relative mt-16 lg:mt-0 min-h-[460px] md:min-h-[640px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.4, delay: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
              style={{ y: yA }}
              className="absolute right-0 top-0 w-[78%] md:w-[68%] aspect-[3/4] overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80&auto=format&fit=crop"
                alt="Latte art in a calm cafe"
                className="w-full h-full object-cover image-warm"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.4, delay: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
              style={{ y: yB }}
              className="absolute left-0 bottom-12 w-[58%] aspect-[4/5] overflow-hidden shadow-[0_30px_80px_-30px_rgba(43,29,18,0.35)] dark:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]"
            >
              <img
                src="https://images.unsplash.com/photo-1559305289-4c31700ba9cb?w=800&q=80&auto=format&fit=crop"
                alt="Pastries and morning light"
                className="w-full h-full object-cover image-warm"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1 }}
              style={{ y: yC }}
              className="absolute -left-2 top-8 hidden md:block"
            >
              <div className="rotate-[-6deg] surface-elevated px-5 py-3 border border-[var(--line)] backdrop-blur-sm">
                <p className="font-script text-2xl text-[var(--accent)] leading-none">
                  with care.
                </p>
                <p className="text-[10px] tracking-[0.32em] uppercase text-subtle mt-1.5">
                  brewed since dawn
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="absolute right-0 bottom-0 hidden md:flex items-center gap-3"
            >
              <span className="text-[10px] tracking-[0.3em] uppercase text-subtle">Scroll</span>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowDownRight size={14} strokeWidth={1.5} />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="mt-28 md:mt-40 border-y border-[var(--line-soft)] py-6 overflow-hidden">
        <div className="flex gap-14 scroll-marquee whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex gap-14 shrink-0">
              {[
                "Single origin",
                "Sourdough daily",
                "Slow brewed",
                "Quiet hours 3 — 5",
                "Garden seating",
                "Vinyl evenings",
                "Honey & oat",
                "Hand-poured",
              ].map((t, j) => (
                <span key={j} className="font-serif italic text-2xl text-muted flex items-center gap-14 shrink-0">
                  {t} <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
