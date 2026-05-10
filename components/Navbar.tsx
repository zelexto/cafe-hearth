"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeSwitcher from "./ThemeSwitcher";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/story", label: "Story" },
  { href: "/reservation", label: "Reservation" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-md bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] border-b border-[var(--line-soft)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1480px] mx-auto px-6 md:px-10 lg:px-14">
        <div className="flex items-center justify-between h-20 md:h-24">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-full border border-[var(--fg)] flex items-center justify-center transition-transform duration-700 group-hover:rotate-45">
              <span className="font-serif text-lg leading-none translate-y-[1px]">Z</span>
            </div>
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="font-serif text-[15px] tracking-wide">Zelexto Hearth</span>
              <span className="text-[9px] tracking-[0.32em] uppercase text-subtle">Cafe — est. 2014</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-10">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[13px] tracking-[0.18em] uppercase font-medium transition-colors duration-300 link-underline ${
                    active ? "" : "text-muted hover:text-[var(--fg)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeSwitcher />
            <Link
              href="/reservation"
              className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--fg)] text-[11px] tracking-[0.18em] uppercase font-medium hover:bg-[var(--fg)] hover:text-[var(--bg)] transition-colors duration-500"
            >
              Reserve
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center hover:bg-[var(--bg-soft)]"
              aria-label="Menu"
            >
              {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
            className="lg:hidden border-t border-[var(--line-soft)] bg-[var(--bg)]"
          >
            <nav className="flex flex-col px-6 py-8 gap-1">
              {links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    className="block py-4 font-serif text-3xl border-b border-[var(--line-soft)] hover:text-[var(--accent)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <Link
                href="/reservation"
                className="mt-8 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[var(--fg)] text-[var(--bg)] text-[12px] tracking-[0.18em] uppercase"
              >
                Reserve a Table
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
