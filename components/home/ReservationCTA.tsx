"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Reveal from "../Reveal";

export default function ReservationCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} className="relative h-[88vh] md:h-screen min-h-[640px] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 -top-[8%] -bottom-[8%]">
        <img
          src="https://images.unsplash.com/photo-1525193612562-0ec53b0e5d7c?w=2000&q=85&auto=format&fit=crop"
          alt="Warm cafe interior at dusk"
          className="w-full h-full object-cover image-warm"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(20,12,5,0.55)] via-[rgba(20,12,5,0.45)] to-[rgba(20,12,5,0.7)]" />

      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-[1480px] mx-auto px-6 md:px-10 lg:px-14 w-full">
          <Reveal>
            <div className="grid grid-cols-12 gap-x-10">
              <div className="col-span-12 lg:col-span-9 lg:col-start-2">
                <p className="text-[11px] tracking-[0.32em] uppercase text-[#e9d8c2] mb-8">
                  An invitation
                </p>
                <h2 className="font-serif text-[clamp(2.6rem,8vw,7.4rem)] leading-[0.98] tracking-[-0.02em] text-[#fbf3e4]">
                  Reserve your{" "}
                  <em className="editorial-italic text-[#e9c5a0]">quiet corner.</em>
                </h2>
                <p className="mt-10 max-w-[520px] text-[#e9d8c2]/85 text-[16px] leading-[1.85]">
                  Choose a window seat for the morning, or a candle table for the evening.
                  Either way, we'll save it for you.
                </p>
                <div className="mt-12 flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/reservation"
                    className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#fbf3e4] text-[#2b1d12] text-[12px] tracking-[0.22em] uppercase font-medium hover:bg-[#e9c5a0] transition-all duration-500 hover:translate-y-[-2px]"
                  >
                    Book a table
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full border border-[#fbf3e4]/70 text-[#fbf3e4] text-[12px] tracking-[0.22em] uppercase font-medium hover:bg-[#fbf3e4] hover:text-[#2b1d12] transition-all duration-500 hover:translate-y-[-2px]"
                  >
                    Get in touch
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="absolute bottom-8 right-6 md:right-14 z-10 flex items-center gap-4 text-[#e9d8c2]/80">
        <span className="font-script text-3xl">slow down</span>
        <span className="w-12 h-px bg-[#e9d8c2]/40" />
      </div>
    </section>
  );
}
