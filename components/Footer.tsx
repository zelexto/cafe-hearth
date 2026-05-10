"use client";

import Link from "next/link";
import { Instagram, Facebook, Twitter, ArrowUpRight, ArrowRight } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="surface-soft relative overflow-hidden">
      <div className="max-w-[1480px] mx-auto px-6 md:px-10 lg:px-14 pt-28 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-5">
            <p className="kicker mb-6">Stay in the slow lane</p>
            <h3 className="font-serif text-4xl md:text-5xl leading-[1.05] tracking-[-0.02em] mb-8 max-w-[420px]">
              Letters from the <em className="editorial-italic">hearth</em>, written slowly.
            </h3>
            <p className="text-muted text-[15px] leading-relaxed mb-8 max-w-[440px]">
              Once a month — seasonal menus, quiet readings, brewing notes from our roasters. No noise. Only what's worth holding.
            </p>
            <form className="flex items-center gap-4 max-w-[440px] border-b border-[var(--fg)]">
              <input
                type="email"
                placeholder="your.email@hearth.com"
                className="flex-1 py-4 bg-transparent text-[15px] placeholder:text-subtle"
              />
              <button
                type="submit"
                className="w-11 h-11 rounded-full bg-[var(--fg)] text-[var(--bg)] flex items-center justify-center hover:bg-[var(--accent)] transition-colors"
                aria-label="Subscribe"
              >
                <ArrowRight size={16} strokeWidth={1.5} />
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-10">
            <div>
              <p className="kicker mb-5">Visit</p>
              <p className="font-serif text-xl leading-snug mb-2">42 Linden Lane</p>
              <p className="text-muted text-sm leading-relaxed">
                Old Quarter District<br />
                Lisbon, 1200-109
              </p>
              <a href="#" className="inline-flex items-center gap-1.5 mt-4 text-[12px] tracking-[0.2em] uppercase link-underline">
                Get directions <ArrowUpRight size={13} strokeWidth={1.5} />
              </a>
            </div>

            <div>
              <p className="kicker mb-5">Hours</p>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between gap-4">
                  <span className="text-muted">Mon — Fri</span>
                  <span className="font-serif">07 — 20</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span className="text-muted">Sat</span>
                  <span className="font-serif">08 — 22</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span className="text-muted">Sun</span>
                  <span className="font-serif">09 — 18</span>
                </li>
              </ul>
            </div>

            <div>
              <p className="kicker mb-5">Wander</p>
              <ul className="space-y-2.5 text-sm">
                {[
                  ["/", "Home"],
                  ["/menu", "Menu"],
                  ["/story", "Our story"],
                  ["/reservation", "Reservation"],
                  ["/contact", "Contact"],
                ].map(([h, l]) => (
                  <li key={h}>
                    <Link href={h} className="link-underline text-muted hover:text-[var(--fg)] transition-colors">
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-8 border-t border-[var(--line-soft)] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full border border-[var(--fg)] flex items-center justify-center">
              <span className="font-serif text-base leading-none translate-y-[1px]">Z</span>
            </div>
            <p className="font-serif text-base">Zelexto Hearth Cafe</p>
          </div>

          <div className="flex items-center gap-5">
            <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full border border-[var(--line)] flex items-center justify-center hover:bg-[var(--fg)] hover:text-[var(--bg)] hover:border-[var(--fg)] transition-all duration-500">
              <Instagram size={14} strokeWidth={1.5} />
            </a>
            <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full border border-[var(--line)] flex items-center justify-center hover:bg-[var(--fg)] hover:text-[var(--bg)] hover:border-[var(--fg)] transition-all duration-500">
              <Facebook size={14} strokeWidth={1.5} />
            </a>
            <a href="#" aria-label="Twitter" className="w-9 h-9 rounded-full border border-[var(--line)] flex items-center justify-center hover:bg-[var(--fg)] hover:text-[var(--bg)] hover:border-[var(--fg)] transition-all duration-500">
              <Twitter size={14} strokeWidth={1.5} />
            </a>
          </div>

          <p className="text-[11px] tracking-[0.18em] uppercase text-subtle">
            © {year} Zelexto Hearth — Crafted with quiet care
          </p>
        </div>
      </div>

      <p className="font-serif text-[18vw] leading-[0.85] text-[var(--fg)]/[0.04] dark:text-[var(--fg)]/[0.05] select-none pointer-events-none whitespace-nowrap pl-6 -mb-6 md:-mb-12">
        Hearth.
      </p>
    </footer>
  );
}
