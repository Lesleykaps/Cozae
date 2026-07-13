"use client";

import { Container } from "@/components/ui/Container";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { label: "Exclusive", href: "#featured" },
  { label: "New Arrivals", href: "#products" },
  { label: "Wooden", href: "#products" },
  { label: "Showcase", href: "#flash" },
  { label: "Accessories", href: "#products" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <Container className="flex items-center justify-between gap-6 py-5">
        {/* Left: ENG + Search */}
        <div className="flex items-center gap-3">
          <button
            aria-label="Language"
            className="hidden h-9 items-center gap-1.5 rounded-full px-2 text-xs font-medium text-cream/80 hover:text-cream md:inline-flex"
          >
            ENG <span aria-hidden>▾</span>
          </button>
          <label className="hidden h-10 items-center gap-2 rounded-full bg-cream/10 px-4 text-sm text-cream/80 ring-1 ring-cream/15 backdrop-blur-sm md:flex md:w-56">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle
                cx="11"
                cy="11"
                r="7"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="m20 20-3.5-3.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <input
              placeholder="Search"
              className="flex-1 bg-transparent placeholder:text-cream/50 focus:outline-none"
            />
          </label>
        </div>

        {/* Center: Logo + Nav */}
        <div className="flex flex-1 items-center justify-center gap-10">
          <Link href="/" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-cream text-cocoa">
              <span className="font-display text-base font-semibold">C</span>
            </span>
            <span className="font-display text-xl tracking-wide text-cream">
              Cozae
            </span>
          </Link>
          <nav className="hidden items-center gap-7 lg:flex">
            {navItems.map((n) => (
              <Link
                key={n.label}
                href={n.href}
                className="text-sm font-medium text-cream/75 transition-colors hover:text-cream"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right: Contact */}
        <div className="flex items-center gap-3">
          <Link
            href="#newsletter"
            className="inline-flex h-10 items-center justify-center rounded-full bg-cream px-5 text-xs font-semibold uppercase tracking-widest text-cocoa transition-colors hover:bg-white"
          >
            Contact
          </Link>
          <button
            className="grid h-10 w-10 place-items-center rounded-full bg-cream/10 text-cream ring-1 ring-cream/15 lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <span className="block h-0.5 w-5 bg-cream" />
          </button>
        </div>
      </Container>

      {open && (
        <Container className="lg:hidden">
          <div className="mt-2 rounded-2xl bg-cocoa p-4">
            {navItems.map((n) => (
              <Link
                key={n.label}
                href={n.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-sm text-cream/90"
              >
                {n.label}
              </Link>
            ))}
          </div>
        </Container>
      )}
    </header>
  );
}
