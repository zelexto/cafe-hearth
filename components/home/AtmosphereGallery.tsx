"use client";

import { motion } from "framer-motion";
import Reveal from "../Reveal";

const images = [
  { src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&q=80&auto=format&fit=crop", alt: "Cafe interior with natural light", aspect: "aspect-[4/5]", caption: "Linden Lane, mornings" },
  { src: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=1200&q=80&auto=format&fit=crop", alt: "Quiet reading corner", aspect: "aspect-[4/3]", caption: "Reading hours" },
  { src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=1200&q=80&auto=format&fit=crop", alt: "Espresso preparation", aspect: "aspect-[3/4]", caption: "Small batch pour" },
  { src: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=1200&q=80&auto=format&fit=crop", alt: "Wooden table with coffee", aspect: "aspect-square", caption: "Long shared tables" },
  { src: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1200&q=80&auto=format&fit=crop", alt: "Tea and pastries", aspect: "aspect-[4/5]", caption: "Afternoon ritual" },
  { src: "https://images.unsplash.com/photo-1525193612562-0ec53b0e5d7c?w=1200&q=80&auto=format&fit=crop", alt: "Warm interior glow", aspect: "aspect-[4/3]", caption: "Last light" },
];

export default function AtmosphereGallery() {
  return (
    <section className="relative py-28 md:py-40">
      <div className="max-w-[1480px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="grid grid-cols-12 gap-x-10 mb-16 md:mb-20 items-end">
            <div className="col-span-12 lg:col-span-7">
              <p className="kicker mb-6">An atmosphere, in pictures</p>
              <h2 className="editorial-heading text-[clamp(2.4rem,6vw,5.4rem)]">
                Quiet light, warm wood,{" "}
                <em className="editorial-italic text-[var(--accent)]">held breath</em>.
              </h2>
            </div>
            <div className="col-span-12 lg:col-span-4 lg:col-start-9 mt-6 lg:mt-0">
              <p className="text-muted text-[15px] leading-[1.8] max-w-[380px]">
                Six small frames from inside the cafe — chosen the same way we choose music: by feel, not by trend.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-12 gap-4 md:gap-6">
          <Tile className="col-span-12 md:col-span-7 md:row-span-2" image={images[0]} delay={0} />
          <Tile className="col-span-6 md:col-span-5" image={images[1]} delay={0.05} translateY={20} />
          <Tile className="col-span-6 md:col-span-5 md:translate-y-12" image={images[2]} delay={0.1} translateY={20} />
          <Tile className="col-span-6 md:col-span-4" image={images[3]} delay={0.15} translateY={40} />
          <Tile className="col-span-6 md:col-span-4 md:translate-y-10" image={images[4]} delay={0.2} translateY={40} />
          <Tile className="col-span-12 md:col-span-4" image={images[5]} delay={0.25} translateY={40} />
        </div>
      </div>
    </section>
  );
}

function Tile({
  image,
  className,
  delay,
  translateY = 0,
}: {
  image: { src: string; alt: string; aspect: string; caption: string };
  className?: string;
  delay: number;
  translateY?: number;
}) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 30 + translateY * 0.2 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1, delay, ease: [0.2, 0.8, 0.2, 1] }}
      className={`group relative overflow-hidden ${className ?? ""}`}
    >
      <div className={`relative w-full ${image.aspect} overflow-hidden`}>
        <motion.img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover image-warm transition-transform duration-[1400ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.04]"
        />
      </div>
      <figcaption className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        <span className="inline-block px-3 py-1.5 surface-elevated text-[10px] tracking-[0.3em] uppercase">
          {image.caption}
        </span>
      </figcaption>
    </motion.figure>
  );
}
