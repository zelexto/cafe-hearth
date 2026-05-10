"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../Reveal";

type Item = {
  name: string;
  description: string;
  price: string;
  note?: string;
  image: string;
};

const data: Record<string, Item[]> = {
  Coffee: [
    { name: "Cortado de la Casa", description: "House espresso, warmed milk, single origin Honduras", price: "4.20", note: "Most loved", image: "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?w=900&q=80&auto=format&fit=crop" },
    { name: "Slow drip — Yirgacheffe", description: "Floral, blueberry, gentle citrus finish", price: "5.40", image: "https://images.unsplash.com/photo-1545665225-b23b99e4d45e?w=900&q=80&auto=format&fit=crop" },
    { name: "Honey oat latte", description: "Local wildflower honey, oat milk, double shot", price: "5.10", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=900&q=80&auto=format&fit=crop" },
    { name: "Cardamom mocha", description: "Dark cocoa, freshly ground cardamom, whole milk", price: "5.60", image: "https://images.unsplash.com/photo-1517959105821-eaf2591984ca?w=900&q=80&auto=format&fit=crop" },
  ],
  Bakery: [
    { name: "Brown butter croissant", description: "Twenty-eight folds, slow proved, four-thirty oven", price: "3.80", note: "Baker's choice", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900&q=80&auto=format&fit=crop" },
    { name: "Fig & rosemary loaf", description: "Country sourdough, mission figs, garden rosemary", price: "6.20", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=900&q=80&auto=format&fit=crop" },
    { name: "Almond tart", description: "Vanilla cream, toasted slivers, light powdered sugar", price: "4.40", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=900&q=80&auto=format&fit=crop" },
    { name: "Cinnamon snail", description: "Warm spices, brown butter glaze, sea salt finish", price: "3.90", image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=900&q=80&auto=format&fit=crop" },
  ],
  Breakfast: [
    { name: "Slow oats bowl", description: "Steel-cut oats, poached pear, cinnamon, almond cream", price: "9.40", note: "Quiet favourite", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=900&q=80&auto=format&fit=crop" },
    { name: "Egg & herb tartine", description: "Soft egg, chive, lemon ricotta on country toast", price: "11.20", image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=900&q=80&auto=format&fit=crop" },
    { name: "Garden plate", description: "Seasonal greens, tomato confit, soft-boiled egg", price: "12.80", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900&q=80&auto=format&fit=crop" },
    { name: "Honey yoghurt parfait", description: "Greek yoghurt, granola, chamomile honey", price: "7.60", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=900&q=80&auto=format&fit=crop" },
  ],
  Desserts: [
    { name: "Burnt basque cheesecake", description: "Caramelised top, soft centre, cracked sea salt", price: "7.80", note: "Pastry pick", image: "https://images.unsplash.com/photo-1542124948-dc391252a940?w=900&q=80&auto=format&fit=crop" },
    { name: "Olive oil cake", description: "Citrus zest, almond crumble, chamomile cream", price: "6.40", image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=900&q=80&auto=format&fit=crop" },
    { name: "Dark chocolate pot", description: "70% Valrhona, sea salt, shortbread spoon", price: "6.80", image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=900&q=80&auto=format&fit=crop" },
    { name: "Pear & honey tart", description: "Poached pears, vanilla custard, brown butter shell", price: "7.20", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=900&q=80&auto=format&fit=crop" },
  ],
};

const categories = Object.keys(data);

export default function FeaturedMenu() {
  const [active, setActive] = useState(categories[0]);
  const items = data[active];
  const featured = items[0];
  const rest = items.slice(1);

  return (
    <section className="relative surface-soft py-28 md:py-40 overflow-hidden">
      <div className="max-w-[1480px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="grid grid-cols-12 gap-x-10 mb-16 md:mb-20">
            <div className="col-span-12 lg:col-span-5">
              <p className="kicker mb-6">From the menu</p>
              <h2 className="editorial-heading text-[clamp(2.4rem,6vw,5.4rem)]">
                What we'll <em className="editorial-italic text-[var(--accent)]">offer you</em>{" "}
                today.
              </h2>
            </div>
            <div className="col-span-12 lg:col-span-6 lg:col-start-7 flex lg:items-end">
              <p className="text-[16px] leading-[1.8] text-muted max-w-[460px]">
                The menu is small on purpose. Each plate is given the room to be itself, and the kitchen the time to listen.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="flex flex-wrap items-center gap-2 mb-14 md:mb-20 border-b border-[var(--line-soft)] pb-2">
            {categories.map((cat) => {
              const on = active === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`relative px-5 py-3 text-[12px] tracking-[0.22em] uppercase font-medium transition-colors ${
                    on ? "text-[var(--fg)]" : "text-subtle hover:text-[var(--fg)]"
                  }`}
                >
                  {cat}
                  {on && (
                    <motion.span
                      layoutId="menu-underline"
                      className="absolute left-0 right-0 -bottom-[3px] h-px bg-[var(--fg)]"
                      transition={{ type: "spring", stiffness: 280, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
            <Link
              href="/menu"
              className="ml-auto text-[12px] tracking-[0.22em] uppercase link-underline flex items-center gap-1.5"
            >
              Full menu <ArrowUpRight size={13} strokeWidth={1.5} />
            </Link>
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            className="grid grid-cols-12 gap-x-6 lg:gap-x-12 gap-y-10"
          >
            <div className="col-span-12 lg:col-span-7 relative">
              <div className="relative aspect-[4/3] md:aspect-[5/4] overflow-hidden">
                <img src={featured.image} alt={featured.name} className="w-full h-full object-cover image-warm" />
              </div>
              {featured.note && (
                <div className="absolute top-5 left-5 surface-elevated px-3.5 py-1.5 border border-[var(--line)]">
                  <p className="text-[10px] tracking-[0.3em] uppercase">{featured.note}</p>
                </div>
              )}
              <div className="mt-7 flex items-end justify-between gap-6">
                <div>
                  <p className="kicker mb-3">Featured today</p>
                  <h3 className="editorial-heading text-[clamp(1.8rem,3.2vw,2.6rem)] mb-3">
                    {featured.name}
                  </h3>
                  <p className="text-muted max-w-[460px] text-[15px] leading-relaxed">
                    {featured.description}
                  </p>
                </div>
                <p className="font-serif text-3xl shrink-0">€{featured.price}</p>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-5 lg:pt-6 self-start">
              <ul className="divide-y divide-[var(--line-soft)]">
                {rest.map((item, i) => (
                  <li key={i} className="py-6 group">
                    <div className="flex items-baseline gap-4">
                      <h4 className="font-serif text-2xl flex-shrink-0">{item.name}</h4>
                      <span className="flex-1 border-b border-dotted border-[var(--line)] translate-y-[-4px]" />
                      <p className="font-serif text-xl whitespace-nowrap">€{item.price}</p>
                    </div>
                    <p className="text-muted text-[14px] mt-2 leading-relaxed max-w-[420px]">
                      {item.description}
                    </p>
                    {item.note && (
                      <p className="font-script text-[var(--accent)] text-lg mt-1.5">— {item.note}</p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
