"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, Users, Mail, Phone, User, ArrowUpRight, Check, MapPin } from "lucide-react";
import Reveal from "../Reveal";

const seatings = ["Morning · 08–11", "Lunch · 12–14", "Afternoon · 15–17", "Evening · 18–21"];
const occasions = ["Quiet visit", "Birthday", "Anniversary", "Working alone", "First time"];

export default function ReservationPage() {
  const [submitted, setSubmitted] = useState(false);
  const [seating, setSeating] = useState(seatings[0]);
  const [occasion, setOccasion] = useState(occasions[0]);
  const [guests, setGuests] = useState(2);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <Hero />
      <section className="py-20 md:py-28">
        <div className="max-w-[1480px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-12 gap-x-10 gap-y-16">
            <div className="col-span-12 lg:col-span-7">
              <Reveal>
                <div className="surface-elevated p-6 md:p-12 rounded-[28px] border border-[var(--line)] shadow-[0_30px_80px_-50px_rgba(43,29,18,0.35)] dark:shadow-[0_30px_80px_-50px_rgba(0,0,0,0.7)]">
                  <AnimatePresence mode="wait">
                    {!submitted ? (
                      <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleSubmit}
                        className="space-y-10"
                      >
                        <div>
                          <p className="kicker mb-3">Reserve a corner</p>
                          <h2 className="editorial-heading text-[clamp(1.8rem,3vw,2.4rem)]">
                            Tell us when you'd like to come.
                          </h2>
                        </div>

                        <div>
                          <p className="label mb-4">Time of day</p>
                          <div className="flex flex-wrap gap-2.5">
                            {seatings.map((s) => {
                              const active = seating === s;
                              return (
                                <button
                                  key={s}
                                  type="button"
                                  onClick={() => setSeating(s)}
                                  className={`px-4 py-2.5 rounded-full text-[12px] tracking-[0.12em] uppercase border transition-all duration-400 ${
                                    active
                                      ? "bg-[var(--fg)] text-[var(--bg)] border-[var(--fg)]"
                                      : "border-[var(--line)] text-muted hover:border-[var(--fg)]"
                                  }`}
                                >
                                  {s}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
                          <Field label="Date" icon={<Calendar size={14} strokeWidth={1.5} />}>
                            <input type="date" className="field" required />
                          </Field>
                          <Field label="Time" icon={<Clock size={14} strokeWidth={1.5} />}>
                            <input type="time" className="field" required />
                          </Field>
                        </div>

                        <div>
                          <p className="label mb-4 flex items-center gap-2">
                            <Users size={14} strokeWidth={1.5} />
                            Guests
                          </p>
                          <div className="flex items-center gap-3 flex-wrap">
                            {[1, 2, 3, 4, 5, 6, 8].map((n) => {
                              const active = guests === n;
                              return (
                                <button
                                  key={n}
                                  type="button"
                                  onClick={() => setGuests(n)}
                                  className={`w-12 h-12 rounded-full font-serif text-lg transition-all duration-400 ${
                                    active
                                      ? "bg-[var(--fg)] text-[var(--bg)]"
                                      : "border border-[var(--line)] text-muted hover:border-[var(--fg)]"
                                  }`}
                                >
                                  {n === 8 ? "8+" : n}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
                          <Field label="Your name" icon={<User size={14} strokeWidth={1.5} />}>
                            <input type="text" placeholder="Full name" className="field" required />
                          </Field>
                          <Field label="Phone" icon={<Phone size={14} strokeWidth={1.5} />}>
                            <input type="tel" placeholder="+351 ..." className="field" required />
                          </Field>
                          <Field label="Email" icon={<Mail size={14} strokeWidth={1.5} />} className="md:col-span-2">
                            <input type="email" placeholder="you@home.com" className="field" required />
                          </Field>
                        </div>

                        <div>
                          <p className="label mb-4">Occasion</p>
                          <div className="flex flex-wrap gap-2.5">
                            {occasions.map((o) => {
                              const active = occasion === o;
                              return (
                                <button
                                  key={o}
                                  type="button"
                                  onClick={() => setOccasion(o)}
                                  className={`px-4 py-2.5 rounded-full text-[12px] tracking-[0.12em] uppercase border transition-all duration-400 ${
                                    active
                                      ? "bg-[var(--fg)] text-[var(--bg)] border-[var(--fg)]"
                                      : "border-[var(--line)] text-muted hover:border-[var(--fg)]"
                                  }`}
                                >
                                  {o}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <Field label="A note (optional)">
                          <textarea
                            rows={3}
                            placeholder="Window seat, dietary needs, anything else…"
                            className="field resize-none"
                          />
                        </Field>

                        <div className="pt-4">
                          <button type="submit" className="btn-primary">
                            Send reservation
                            <ArrowUpRight size={15} strokeWidth={1.5} />
                          </button>
                          <p className="mt-5 text-xs text-subtle leading-relaxed">
                            We'll write back the same day. For groups of nine or more, please send us an email at hello@zelexto.com.
                          </p>
                        </div>
                      </motion.form>
                    ) : (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="py-10 text-center"
                      >
                        <motion.div
                          initial={{ scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                          className="w-16 h-16 rounded-full mx-auto bg-[var(--accent-soft)]/30 flex items-center justify-center mb-8"
                        >
                          <Check size={22} strokeWidth={1.5} className="text-[var(--accent)]" />
                        </motion.div>
                        <h3 className="editorial-heading text-[clamp(1.8rem,3.4vw,2.6rem)] mb-5">
                          Your corner is{" "}
                          <em className="editorial-italic text-[var(--accent)]">held</em>.
                        </h3>
                        <p className="text-muted max-w-[420px] mx-auto leading-[1.85] mb-8">
                          We'll send a quiet confirmation to your inbox shortly. If anything changes, simply reply — no rush.
                        </p>
                        <button
                          onClick={() => setSubmitted(false)}
                          className="text-[12px] tracking-[0.22em] uppercase link-underline"
                        >
                          Make another reservation
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            </div>

            <div className="col-span-12 lg:col-span-4 lg:col-start-9 space-y-12">
              <Reveal delay={0.1}>
                <div>
                  <p className="kicker mb-5">Visit us</p>
                  <p className="font-serif text-2xl leading-snug mb-2">42 Linden Lane</p>
                  <p className="text-muted leading-relaxed mb-4">
                    Old Quarter District<br />
                    Lisbon, 1200-109
                  </p>
                  <a
                    href="https://maps.google.com"
                    className="inline-flex items-center gap-1.5 text-[12px] tracking-[0.22em] uppercase link-underline"
                  >
                    Open in maps <ArrowUpRight size={13} strokeWidth={1.5} />
                  </a>
                </div>
              </Reveal>

              <Reveal delay={0.15}>
                <div>
                  <p className="kicker mb-5">Hours</p>
                  <ul className="space-y-3 text-[15px]">
                    <li className="flex justify-between gap-4 border-b border-[var(--line-soft)] pb-3">
                      <span className="text-muted">Monday — Friday</span>
                      <span className="font-serif">07 — 20</span>
                    </li>
                    <li className="flex justify-between gap-4 border-b border-[var(--line-soft)] pb-3">
                      <span className="text-muted">Saturday</span>
                      <span className="font-serif">08 — 22</span>
                    </li>
                    <li className="flex justify-between gap-4 border-b border-[var(--line-soft)] pb-3">
                      <span className="text-muted">Sunday</span>
                      <span className="font-serif">09 — 18</span>
                    </li>
                    <li className="flex justify-between gap-4 pb-2">
                      <span className="text-muted">Quiet hours</span>
                      <span className="font-serif">15 — 17</span>
                    </li>
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="surface-soft rounded-[24px] p-6 border border-[var(--line)]">
                  <p className="font-script text-2xl text-[var(--accent)] mb-3">a small note —</p>
                  <p className="text-muted text-[14px] leading-[1.85]">
                    Tables are held for fifteen minutes. If you're running late, simply send a message — we'll save it longer.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <MapSection />
    </div>
  );
}

function Hero() {
  return (
    <section className="pt-36 md:pt-44 pb-12 md:pb-16">
      <div className="max-w-[1480px] mx-auto px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-12 gap-x-10 items-end">
          <div className="col-span-12 lg:col-span-8">
            <p className="kicker mb-8">A reservation, kept gently</p>
            <h1 className="editorial-heading text-[clamp(2.6rem,7vw,6.4rem)]">
              Reserve your{" "}
              <em className="editorial-italic text-[var(--accent)]">quiet corner</em>.
            </h1>
          </div>
          <div className="col-span-12 lg:col-span-3 lg:col-start-10 mt-8 lg:mt-0">
            <p className="text-muted text-[16px] leading-[1.85] max-w-[320px]">
              Pick a time, write a small note. We'll save the seat that suits the day.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  icon,
  children,
  className = "",
}: {
  label: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="label mb-1.5 flex items-center gap-2">
        {icon}
        {label}
      </p>
      {children}
    </div>
  );
}

function MapSection() {
  return (
    <section className="pb-24 md:pb-32">
      <div className="max-w-[1480px] mx-auto px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="grid grid-cols-12 gap-x-10 mb-10">
            <div className="col-span-12 lg:col-span-7">
              <p className="kicker mb-5">Find us, slowly</p>
              <h2 className="editorial-heading text-[clamp(1.8rem,4vw,3.4rem)]">
                A walk through the old quarter, then{" "}
                <em className="editorial-italic text-[var(--accent)]">turn left</em>.
              </h2>
            </div>
          </div>
          <div className="relative aspect-[16/9] md:aspect-[2.4/1] w-full overflow-hidden rounded-[24px] border border-[var(--line)]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d99775.50032925373!2d-9.234440193554687!3d38.74362720000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd19331a61e4f33f%3A0x400ebbde49036d0!2sLisbon!5e0!3m2!1sen!2spt!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Map to Zelexto Hearth Cafe"
              className="block grayscale-[20%] contrast-[0.95]"
            />
            <div className="absolute top-6 left-6 surface-elevated px-5 py-4 border border-[var(--line)] rounded-2xl pointer-events-none">
              <div className="flex items-center gap-3">
                <MapPin size={16} strokeWidth={1.5} className="text-[var(--accent)]" />
                <div>
                  <p className="font-serif text-base leading-tight">Zelexto Hearth Cafe</p>
                  <p className="text-[10px] tracking-[0.3em] uppercase text-subtle mt-0.5">42 Linden Lane</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
