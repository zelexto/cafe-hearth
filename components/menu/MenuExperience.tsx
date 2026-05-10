"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Reveal from "../Reveal";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

type Dish = {
  name: string;
  description: string;
  price: string;
  tag?: string;
};

type Section = {
  id: string;
  no: string;
  title: string;
  subtitle: string;
  body: string;
  hero: string;
  hours: string;
  chef: { name: string; quote: string };
  featured: Dish & { image: string };
  list: Dish[];
};

const sections: Section[] = [
  {
    id: "morning-coffee",
    no: "I",
    title: "Morning coffee",
    subtitle: "Single origins, slow methods",
    body: "We rest our beans fourteen days before they reach the cup. Each method here is chosen for one thing — to let the bean speak in its own voice.",
    hero: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1400&q=85&auto=format&fit=crop",
    hours: "Served from 07:00",
    chef: {
      name: "Mateus, head barista",
      quote: "Coffee is a kindness. We try to keep ours quiet, honest, and slightly more generous than expected.",
    },
    featured: {
      name: "Yirgacheffe pour-over",
      description: "A single origin from the cooperatives of Kochere — bright, floral, with the patience of bergamot and a long finish of honey.",
      price: "5.40",
      tag: "House pour",
      image: "https://images.unsplash.com/photo-1545665225-b23b99e4d45e?w=1400&q=85&auto=format&fit=crop",
    },
    list: [
      { name: "Cortado de la Casa", description: "House espresso, warmed milk, micro-foam", price: "4.20" },
      { name: "Honey oat latte", description: "Wildflower honey, oat milk, double shot", price: "5.10", tag: "Most loved" },
      { name: "Cardamom mocha", description: "Dark cocoa, freshly ground cardamom", price: "5.60" },
      { name: "Chemex — house blend", description: "Soft chocolate, almond, lingering caramel", price: "5.20" },
      { name: "Iced black, slow", description: "Twelve-hour cold brew, cherrywood note", price: "4.80" },
      { name: "Espresso macchiato", description: "Two thumbs of foam, traditional", price: "3.80" },
    ],
  },
  {
    id: "signature-drinks",
    no: "II",
    title: "Signature drinks",
    subtitle: "Quiet pairings, made by hand",
    body: "Drinks from the bar where coffee meets the herb garden. Made slowly, served on cool stone, often paired with stillness.",
    hero: "https://images.unsplash.com/photo-1517959105821-eaf2591984ca?w=1400&q=85&auto=format&fit=crop",
    hours: "All day, gently",
    chef: {
      name: "Sofia, drinks lead",
      quote: "We treat drinks the way a perfumer treats a fragrance — by what you can almost taste, not by what is loud.",
    },
    featured: {
      name: "Garden tonic, espresso & rosemary",
      description: "A double shot of espresso poured slowly over tonic with rosemary syrup and orange oil. Served in a tall, cool glass.",
      price: "7.20",
      tag: "Bar pick",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=1400&q=85&auto=format&fit=crop",
    },
    list: [
      { name: "Hojicha latte, brown butter", description: "Roasted green tea, brown butter milk", price: "5.40" },
      { name: "Pistachio orgeat oatmilk", description: "House orgeat, espresso, oat", price: "5.80", tag: "New" },
      { name: "Chamomile cortado", description: "Steam-infused chamomile, honey, espresso", price: "5.20" },
      { name: "Fig leaf milk, slow brew", description: "Cold brew, infused fig leaf", price: "5.40" },
      { name: "Rose & vanilla cocoa", description: "Slow simmered cocoa, rose water, vanilla pod", price: "5.60" },
      { name: "Yuzu sparkling tea", description: "Bancha tea, yuzu, soda", price: "4.40" },
    ],
  },
  {
    id: "fresh-bakery",
    no: "III",
    title: "Fresh bakery",
    subtitle: "Folded by hand, baked at dawn",
    body: "The ovens light at four-thirty. Sourdough rests overnight in linen, butter folded twenty-eight times. Bread that remembers it was made.",
    hero: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1400&q=85&auto=format&fit=crop",
    hours: "From 07:00 — until sold out",
    chef: {
      name: "Inês, head baker",
      quote: "I want the loaf to taste like the room it was made in. Quiet hands, warm wood, a little time.",
    },
    featured: {
      name: "Brown butter croissant",
      description: "Twenty-eight folds, slow-proved overnight, baked golden-dark at four-thirty. Best with our cortado, before nine.",
      price: "3.80",
      tag: "Baker's choice",
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1400&q=85&auto=format&fit=crop",
    },
    list: [
      { name: "Fig & rosemary loaf", description: "Country sourdough, mission figs, garden rosemary", price: "6.20" },
      { name: "Almond tart", description: "Vanilla cream, toasted slivers", price: "4.40" },
      { name: "Cinnamon snail", description: "Warm spices, brown butter glaze, sea salt", price: "3.90", tag: "Sunday only" },
      { name: "Walnut & honey scone", description: "Cold butter crumb, local honey", price: "3.40" },
      { name: "Rye banana bread", description: "Brown sugar, dark chocolate, rye flour", price: "3.60" },
      { name: "Olive & fennel focaccia", description: "Hand-stretched, finished with sea salt", price: "4.80" },
    ],
  },
  {
    id: "slow-breakfast",
    no: "IV",
    title: "Slow breakfasts",
    subtitle: "Plates for the unhurried",
    body: "Plates designed to be eaten in the time you actually have. No rush at the table — we'll bring water as long as you need it.",
    hero: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=1400&q=85&auto=format&fit=crop",
    hours: "Served 08:00 — 12:30",
    chef: {
      name: "Andre, kitchen",
      quote: "A good breakfast asks for nothing in return. We try to make ours that way — generous, simple, made of mornings.",
    },
    featured: {
      name: "Garden plate",
      description: "Soft-boiled egg, tomato confit, seasonal greens from the rooftop, country toast, salted butter, herb oil. Served on warm clay.",
      price: "12.80",
      tag: "Quiet favourite",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1400&q=85&auto=format&fit=crop",
    },
    list: [
      { name: "Slow oats, poached pear", description: "Steel-cut oats, cinnamon, almond cream", price: "9.40" },
      { name: "Egg & herb tartine", description: "Soft egg, chives, lemon ricotta", price: "11.20" },
      { name: "Mushrooms on toast", description: "Wild mushrooms, brown butter, thyme", price: "11.80" },
      { name: "Honey yoghurt parfait", description: "Greek yoghurt, granola, chamomile honey", price: "7.60" },
      { name: "Smoked salmon plate", description: "Cured locally, dill cream, rye bread", price: "13.40" },
      { name: "Avocado & seeds", description: "Smashed avocado, sourdough, sesame, lemon", price: "10.20" },
    ],
  },
];

export default function MenuExperience() {
  return (
    <div>
      <MenuHero />
      <div className="space-y-32 md:space-y-44 pb-24 md:pb-36">
        {sections.map((s, i) => (
          <SectionBlock key={s.id} section={s} reverse={i % 2 === 1} />
        ))}
      </div>
      <ClosingBanner />
    </div>
  );
}

function MenuHero() {
  return (
    <section className="pt-36 md:pt-44 pb-16 md:pb-24">
      <div className="max-w-[1480px] mx-auto px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-12 gap-x-10 mb-14">
          <div className="col-span-12 lg:col-span-7">
            <p className="kicker mb-8">The menu — a slow read</p>
            <h1 className="editorial-heading text-[clamp(2.8rem,8vw,7rem)]">
              Things made by hand,{" "}
              <em className="editorial-italic text-[var(--accent)]">slowly</em>,
              for people who choose to stay.
            </h1>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9 mt-8 lg:mt-0 flex flex-col justify-end">
            <p className="text-muted text-[16px] leading-[1.85] max-w-[420px]">
              Four chapters from the kitchen — each a small ritual we keep through every season. Read it slowly, the way you'd read a letter.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-4">
              {sections.map((s, i) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="group flex items-baseline gap-3 py-3 border-t border-[var(--line-soft)]"
                >
                  <span className="font-serif italic text-[var(--accent)] text-lg">{s.no}.</span>
                  <span className="font-serif text-base group-hover:text-[var(--accent)] transition-colors">
                    {s.title}
                  </span>
                  <ArrowDownRight size={13} strokeWidth={1.5} className="ml-auto opacity-50 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionBlock({ section, reverse }: { section: Section; reverse: boolean }) {
  return (
    <section id={section.id} className="relative">
      <div className="max-w-[1480px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="grid grid-cols-12 gap-x-10 mb-14 md:mb-20">
            <div className={`col-span-12 lg:col-span-6 ${reverse ? "lg:order-2 lg:col-start-7" : ""}`}>
              <div className="flex items-baseline gap-5 mb-6">
                <span className="font-serif italic text-5xl md:text-6xl text-[var(--accent)]/70">{section.no}</span>
                <span className="kicker">{section.subtitle}</span>
              </div>
              <h2 className="editorial-heading text-[clamp(2.4rem,5vw,4.4rem)] mb-7">
                {section.title}
              </h2>
              <p className="text-muted text-[16px] leading-[1.85] max-w-[460px]">
                {section.body}
              </p>
              <p className="mt-8 text-[11px] tracking-[0.3em] uppercase text-subtle">
                {section.hours}
              </p>
            </div>

            <div className={`col-span-12 lg:col-span-5 ${reverse ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"} mt-12 lg:mt-0 self-end`}>
              <div className="border-l border-[var(--line)] pl-6">
                <p className="font-serif italic text-2xl leading-[1.5] mb-5">"{section.chef.quote}"</p>
                <p className="text-[11px] tracking-[0.22em] uppercase text-subtle">{section.chef.name}</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-12 gap-x-6 lg:gap-x-12 gap-y-12">
            <div className={`col-span-12 lg:col-span-7 relative ${reverse ? "lg:order-2 lg:col-start-6" : ""}`}>
              <motion.div
                whileHover={{ scale: 1.012 }}
                transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
                className="relative aspect-[4/3] md:aspect-[5/4] overflow-hidden"
              >
                <img
                  src={section.featured.image}
                  alt={section.featured.name}
                  className="w-full h-full object-cover image-warm"
                />
              </motion.div>
              <div className="absolute top-6 left-6 surface-elevated px-4 py-2 border border-[var(--line)]">
                <p className="text-[10px] tracking-[0.32em] uppercase">{section.featured.tag}</p>
              </div>
              <div className="mt-6 flex items-end justify-between gap-6">
                <div>
                  <h3 className="font-serif text-[clamp(1.6rem,2.8vw,2.2rem)] mb-2">{section.featured.name}</h3>
                  <p className="text-muted text-[15px] leading-[1.7] max-w-[480px]">{section.featured.description}</p>
                </div>
                <p className="font-serif text-3xl shrink-0">€{section.featured.price}</p>
              </div>
            </div>

            <div className={`col-span-12 lg:col-span-5 ${reverse ? "lg:order-1 lg:col-start-1" : ""}`}>
              <ul className="divide-y divide-[var(--line-soft)]">
                {section.list.map((item, i) => (
                  <li key={i} className="py-5 group">
                    <div className="flex items-baseline gap-4">
                      <h4 className="font-serif text-xl flex-shrink-0">{item.name}</h4>
                      <span className="flex-1 border-b border-dotted border-[var(--line)] translate-y-[-3px]" />
                      <p className="font-serif text-lg whitespace-nowrap">€{item.price}</p>
                    </div>
                    <p className="text-muted text-[14px] mt-1.5 leading-relaxed max-w-[420px]">
                      {item.description}
                    </p>
                    {item.tag && (
                      <p className="font-script text-[var(--accent)] text-base mt-1">— {item.tag}</p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ClosingBanner() {
  return (
    <section className="surface-soft py-24 md:py-36">
      <div className="max-w-[1480px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="grid grid-cols-12 gap-x-10 items-center">
            <div className="col-span-12 lg:col-span-7">
              <h3 className="editorial-heading text-[clamp(2rem,4.6vw,3.6rem)]">
                Prefer to{" "}
                <em className="editorial-italic text-[var(--accent)]">come hungry</em>?
                <br />
                Save a table — we'll have warm bread waiting.
              </h3>
            </div>
            <div className="col-span-12 lg:col-span-4 lg:col-start-9 mt-8 lg:mt-0 flex flex-col gap-4">
              <Link href="/reservation" className="btn-primary justify-center">
                Reserve a table
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
              <Link href="/contact" className="btn-ghost justify-center">
                Order for an event
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
