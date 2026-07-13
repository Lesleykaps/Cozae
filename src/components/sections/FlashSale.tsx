"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { IMG } from "@/lib/images";

function getTimeLeft(target: number) {
  const diff = Math.max(0, target - Date.now());
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff / 3_600_000) % 24);
  const minutes = Math.floor((diff / 60_000) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export function FlashSale() {
  const [t, setT] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const target = Date.now() + 4 * 86_400_000 + 14 * 3_600_000;
    setT(getTimeLeft(target));
    const id = setInterval(() => setT(getTimeLeft(target)), 1000);
    return () => clearInterval(id);
  }, []);

  const cells: Array<[string, number]> = [
    ["Days", t.days],
    ["Hours", t.hours],
    ["Mins", t.minutes],
    ["Secs", t.seconds],
  ];

  const collage = [IMG.flashA, IMG.flashB, IMG.flashC];

  return (
    <section id="flash" className="bg-bone pb-24 lg:pb-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="grid overflow-hidden rounded-[2rem] bg-cocoa text-cream md:grid-cols-2"
        >
          <div className="p-10 md:p-14">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-widest text-cream">
              Flash Sale
            </span>
            <h2 className="mt-5 font-display text-4xl leading-tight md:text-5xl">
              Get 25% off across the autumn collection.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/75">
              A limited window on twelve atelier pieces — when the timer ends,
              prices return to standard.
            </p>

            <div className="mt-8 grid max-w-md grid-cols-4 gap-3">
              {cells.map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-2xl bg-cream/5 px-3 py-4 text-center ring-1 ring-cream/10"
                >
                  <div className="font-display text-3xl tabular-nums">
                    {String(value).padStart(2, "0")}
                  </div>
                  <div className="mt-1 text-[10px] uppercase tracking-widest text-cream/60">
                    {label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button variant="light" size="lg">
                Shop the Sale
              </Button>
            </div>
          </div>

          <div className="relative grid grid-cols-2 grid-rows-2 gap-3 bg-cocoa-deep p-6 md:p-10">
            {/* Big feature image — fills the full panel height */}
            <div className="relative row-span-2 overflow-hidden rounded-2xl bg-bone">
              <Image
                src={collage[0]}
                alt="Sale item"
                fill
                sizes="(min-width: 768px) 25vw, 45vw"
                className="object-cover"
              />
            </div>
            {/* Two stacked smaller images */}
            <div className="relative overflow-hidden rounded-2xl bg-bone">
              <Image
                src={collage[1]}
                alt="Sale item"
                fill
                sizes="(min-width: 768px) 25vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="relative overflow-hidden rounded-2xl bg-bone">
              <Image
                src={collage[2]}
                alt="Sale item"
                fill
                sizes="(min-width: 768px) 25vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-4 right-4 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-cream shadow-lg">
              -25%
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
