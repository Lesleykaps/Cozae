"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { IMG } from "@/lib/images";

const items = [
  {
    eyebrow: "Series 01",
    title: "Sculpted Floor Lamps",
    body: "Hand-turned solid oak columns paired with linen shades — a pair of statement lights that warm any room with golden, low-glare illumination.",
    discount: "20% Off",
    image: IMG.featuredLamps,
    alt: "Hand-turned wood floor lamps",
  },
  {
    eyebrow: "Series 02",
    title: "Ember Lounge Chair",
    body: "A reading chair built on a steam-bent walnut frame with a wool boucle seat. Designed for long evenings — and a lifetime of them.",
    discount: "New",
    image: IMG.featuredChair,
    alt: "Wooden lounge chair with cream cushion",
  },
];

export function Featured() {
  return (
    <section id="featured" className="relative bg-bone py-24 lg:py-32">
      <Container>
        <div className="mb-12 flex items-end justify-between gap-6">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.25em] text-accent">
              This Week
            </p>
            <h2 className="font-display text-4xl tracking-tight md:text-5xl">
              Featured Product
            </h2>
          </div>
          <div className="hidden max-w-sm text-sm text-muted lg:block">
            A small selection from this week&rsquo;s atelier release — limited
            runs, signed and numbered by the maker.
          </div>
        </div>

        <div className="flex flex-col gap-8">
          {items.map((item, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative grid overflow-hidden rounded-[2rem] bg-cocoa text-cream shadow-[0_30px_80px_-40px_rgba(61,40,23,0.6)] md:grid-cols-2"
            >
              <div className="relative aspect-[4/3] bg-cream-soft md:aspect-auto">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
                <span className="absolute right-6 top-6 rounded-full bg-accent px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-cream shadow-lg">
                  {item.discount}
                </span>
              </div>
              <div className="p-10 md:p-14">
                <p className="mb-3 text-xs uppercase tracking-[0.25em] text-accent">
                  {item.eyebrow}
                </p>
                <h3 className="font-display text-3xl md:text-4xl">
                  {item.title}
                </h3>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/75">
                  {item.body}
                </p>
                <div className="mt-8 flex items-center gap-3">
                  <Button variant="ghost" size="md">
                    Read More
                  </Button>
                  <Button variant="light" size="md">
                    Add to Cart
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
