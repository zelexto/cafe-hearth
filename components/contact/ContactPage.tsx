"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Facebook,
  Twitter,
  ArrowUpRight,
  Check,
} from "lucide-react";
import Reveal from "../Reveal";

const reasons = ["A reservation", "A private event", "Press & writing", "Just to say hello"];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [reason, setReason] = useState(reasons[0]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <Hero />
      <Blocks />
      <Form submitted={submitted} reason={reason} setReason={setReason} onSubmit={onSubmit} />
      <Hello />
    </div>
  );
}

function Hero() {
  return (
    <section className="pt-36 md:pt-44 pb-16 md:pb-20">
      <div className="max-w-[1480px] mx-auto px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10 items-end">
          <div className="col-span-12 lg:col-span-7">
            <p className="kicker mb-8">Write to the hearth</p>
            <h1 className="editorial-heading text-[clamp(2.8rem,8vw,7rem)]">
              We answer slowly,{" "}
              <em className="editorial-italic text-[var(--accent)]">always with care.</em>
            </h1>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9 mt-12 lg:mt-0">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=1000&q=85&auto=format&fit=crop"
                alt="Pouring coffee"
                className="w-full h-full object-cover image-warm"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Blocks() {
  const items = [
    {
      icon: <Mail size={16} strokeWidth={1.5} />,
      label: "Write",
      lines: ["hello@zelexto.com", "press@zelexto.com"],
      action: { text: "Write us", href: "mailto:hello@zelexto.com" },
    },
    {
      icon: <Phone size={16} strokeWidth={1.5} />,
      label: "Call",
      lines: ["+351 21 555 0142", "Mon — Sat, 09 — 18"],
      action: { text: "Call now", href: "tel:+351215550142" },
    },
    {
      icon: <MapPin size={16} strokeWidth={1.5} />,
      label: "Visit",
      lines: ["42 Linden Lane", "Old Quarter, Lisbon"],
      action: { text: "Open in maps", href: "https://maps.google.com" },
    },
  ];

  return (
    <section className="surface-soft py-20 md:py-28">
      <div className="max-w-[1480px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <p className="kicker mb-12">Three quiet ways</p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
          {items.map((it, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="surface-elevated p-7 md:p-9 rounded-[24px] border border-[var(--line)] h-full flex flex-col">
                <div className="w-11 h-11 rounded-full border border-[var(--line)] flex items-center justify-center mb-8 text-[var(--accent)]">
                  {it.icon}
                </div>
                <p className="kicker mb-3">{it.label}</p>
                <div className="space-y-1.5 mb-8 flex-1">
                  {it.lines.map((line, j) => (
                    <p key={j} className={j === 0 ? "font-serif text-2xl leading-tight" : "text-muted text-[14px]"}>
                      {line}
                    </p>
                  ))}
                </div>
                <a
                  href={it.action.href}
                  className="inline-flex items-center gap-1.5 text-[12px] tracking-[0.22em] uppercase link-underline self-start"
                >
                  {it.action.text} <ArrowUpRight size={13} strokeWidth={1.5} />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Form({
  submitted,
  reason,
  setReason,
  onSubmit,
}: {
  submitted: boolean;
  reason: string;
  setReason: (s: string) => void;
  onSubmit: (e: FormEvent) => void;
}) {
  return (
    <section className="py-24 md:py-36">
      <div className="max-w-[1480px] mx-auto px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-12 gap-x-10 gap-y-16">
          <div className="col-span-12 lg:col-span-5">
            <Reveal>
              <p className="kicker mb-6">Send a letter</p>
              <h2 className="editorial-heading text-[clamp(2rem,4.4vw,3.8rem)] mb-8">
                Tell us what's on your{" "}
                <em className="editorial-italic text-[var(--accent)]">mind</em>.
              </h2>
              <p className="text-muted text-[16px] leading-[1.85] max-w-[440px] mb-12">
                Whether it's a reservation, a small celebration, an interview, or simply a kind word — we read everything that arrives, slowly.
              </p>

              <div>
                <p className="kicker mb-5">Find us</p>
                <div className="flex items-center gap-4">
                  <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full border border-[var(--line)] flex items-center justify-center hover:bg-[var(--fg)] hover:text-[var(--bg)] hover:border-[var(--fg)] transition-all duration-500">
                    <Instagram size={15} strokeWidth={1.5} />
                  </a>
                  <a href="#" aria-label="Facebook" className="w-10 h-10 rounded-full border border-[var(--line)] flex items-center justify-center hover:bg-[var(--fg)] hover:text-[var(--bg)] hover:border-[var(--fg)] transition-all duration-500">
                    <Facebook size={15} strokeWidth={1.5} />
                  </a>
                  <a href="#" aria-label="Twitter" className="w-10 h-10 rounded-full border border-[var(--line)] flex items-center justify-center hover:bg-[var(--fg)] hover:text-[var(--bg)] hover:border-[var(--fg)] transition-all duration-500">
                    <Twitter size={15} strokeWidth={1.5} />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <Reveal delay={0.05}>
              <div className="surface-soft rounded-[28px] p-7 md:p-12 border border-[var(--line)]">
                <AnimatePresence mode="wait">
                  {!submitted ? (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={onSubmit}
                      className="space-y-9"
                    >
                      <div>
                        <p className="label mb-4">What's it about?</p>
                        <div className="flex flex-wrap gap-2.5">
                          {reasons.map((r) => {
                            const active = reason === r;
                            return (
                              <button
                                key={r}
                                type="button"
                                onClick={() => setReason(r)}
                                className={`px-4 py-2.5 rounded-full text-[12px] tracking-[0.12em] uppercase border transition-all duration-400 ${
                                  active
                                    ? "bg-[var(--fg)] text-[var(--bg)] border-[var(--fg)]"
                                    : "border-[var(--line)] text-muted hover:border-[var(--fg)]"
                                }`}
                              >
                                {r}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
                        <div>
                          <p className="label mb-1.5">Name</p>
                          <input type="text" placeholder="Full name" className="field" required />
                        </div>
                        <div>
                          <p className="label mb-1.5">Email</p>
                          <input type="email" placeholder="you@home.com" className="field" required />
                        </div>
                      </div>

                      <div>
                        <p className="label mb-1.5">Subject</p>
                        <input type="text" placeholder="A short title" className="field" />
                      </div>

                      <div>
                        <p className="label mb-1.5">Your letter</p>
                        <textarea
                          rows={5}
                          placeholder="Write as much or as little as feels right…"
                          className="field resize-none"
                          required
                        />
                      </div>

                      <div className="pt-2">
                        <button type="submit" className="btn-primary">
                          Send letter
                          <ArrowUpRight size={15} strokeWidth={1.5} />
                        </button>
                      </div>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="ok"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="py-10 text-center"
                    >
                      <div className="w-14 h-14 rounded-full mx-auto bg-[var(--accent-soft)]/30 flex items-center justify-center mb-7">
                        <Check size={20} strokeWidth={1.5} className="text-[var(--accent)]" />
                      </div>
                      <h3 className="editorial-heading text-[clamp(1.8rem,3vw,2.4rem)] mb-4">
                        Letter <em className="editorial-italic text-[var(--accent)]">received</em>.
                      </h3>
                      <p className="text-muted max-w-[420px] mx-auto leading-[1.85]">
                        Thank you for writing. We'll reply from a quiet desk within a day or two.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Hello() {
  return (
    <section className="pb-24 md:pb-32">
      <div className="max-w-[1480px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="relative aspect-[16/9] md:aspect-[2.4/1] w-full overflow-hidden rounded-[24px]">
            <img
              src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=2000&q=85&auto=format&fit=crop"
              alt="Cafe view"
              className="w-full h-full object-cover image-warm"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(20,12,5,0.6)] via-transparent to-transparent" />
            <div className="absolute bottom-8 md:bottom-14 left-8 md:left-14 right-8">
              <p className="font-script text-3xl md:text-5xl text-[#fbf3e4] mb-3">— see you on linden lane.</p>
              <p className="text-[#e9d8c2]/80 text-[12px] tracking-[0.3em] uppercase">42 Linden Lane · Old Quarter, Lisbon</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
