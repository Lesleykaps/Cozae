"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export type FaqItem = { q: string; a: string };

export function Accordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li
            key={i}
            className={
              isOpen
                ? "rounded-2xl bg-cocoa text-cream"
                : "rounded-2xl border border-ink/10 bg-white/60 text-ink hover:border-ink/20"
            }
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left text-sm font-medium md:text-base"
              aria-expanded={isOpen}
            >
              <span>{item.q}</span>
              <span
                className={
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-lg transition-transform " +
                  (isOpen
                    ? "bg-cream/15 rotate-45"
                    : "bg-ink/5 text-ink")
                }
                aria-hidden
              >
                +
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-6 text-sm leading-relaxed text-cream/80">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
