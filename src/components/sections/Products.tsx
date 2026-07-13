"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";
import { useState } from "react";
import { IMG } from "@/lib/images";
import SpotlightCard from "@/components/SpotlightCard";

const categories = [
  "All",
  "Sofas",
  "Chairs",
  "Tables",
  "Beds",
  "Storage",
  "Kitchen",
  "Lifestyle",
];

type Product = {
  name: string;
  price: string;
  tag: string;
  category: string;
  swatches: string[];
  image: string;
  alt: string;
};

const products: Product[] = [
  {
    name: "Atlas Sofa",
    price: "$3,490",
    tag: "Atelier",
    category: "Sofas",
    swatches: ["#3d2817", "#c97b3d", "#ebe1cd"],
    image: IMG.productSofa,
    alt: "Modern wood sofa",
  },
  {
    name: "Halden Lounge",
    price: "$1,290",
    tag: "Bestseller",
    category: "Chairs",
    swatches: ["#8a5a30", "#3d2817", "#ebe1cd"],
    image: IMG.productChair1,
    alt: "Sculptural wood lounge chair",
  },
  {
    name: "Orbit Side Table",
    price: "$540",
    tag: "New",
    category: "Tables",
    swatches: ["#3a2412", "#c97b3d"],
    image: IMG.productTable,
    alt: "Round wood side table",
  },
  {
    name: "Pillar Stool",
    price: "$320",
    tag: "Workshop",
    category: "Storage",
    swatches: ["#8a5a30"],
    image: IMG.productStool,
    alt: "Wood stool",
  },
  {
    name: "Lumen Floor Lamp",
    price: "$890",
    tag: "New",
    category: "Lifestyle",
    swatches: ["#6b4626", "#ebe1cd"],
    image: IMG.productLamp,
    alt: "Standing floor lamp",
  },
  {
    name: "Curve Reader",
    price: "$1,840",
    tag: "Limited",
    category: "Chairs",
    swatches: ["#7a4f2b", "#1a1410"],
    image: IMG.productChair2,
    alt: "Curved reading chair",
  },
];

export function Products() {
  const [active, setActive] = useState("All");
  const visible =
    active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <section id="products" className="bg-bone pb-24 lg:pb-32">
      <Container>
        <div className="mb-10 flex items-end justify-between gap-6">
          <h2 className="font-display text-4xl tracking-tight md:text-5xl">
            Our Products
          </h2>
          <p className="hidden text-sm text-muted md:block">
            Filter the collection — every piece is made-to-order.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[180px_1fr]">
          <aside>
            <ul className="flex flex-row gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible no-scrollbar">
              {categories.map((c) => {
                const isActive = active === c;
                return (
                  <li key={c}>
                    <button
                      onClick={() => setActive(c)}
                      className={
                        "relative whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors lg:rounded-none lg:border-l-2 lg:bg-transparent lg:px-3 lg:py-2 lg:text-left " +
                        (isActive
                          ? "bg-cocoa text-cream lg:border-cocoa lg:bg-transparent lg:text-cocoa"
                          : "bg-cream-soft text-muted hover:text-ink lg:border-transparent lg:hover:border-ink/20")
                      }
                    >
                      {c}
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((p, i) => (
              <motion.article
                key={p.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor="rgba(201, 123, 61, 0.25)"
                  className="group flex h-full flex-col rounded-3xl bg-cream-soft p-5 transition-shadow hover:shadow-[0_30px_60px_-30px_rgba(61,40,23,0.3)]"
                >
                <div className="flex items-start justify-between">
                  <span className="rounded-full bg-bone/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-cocoa">
                    {p.tag}
                  </span>
                  <div className="flex gap-1">
                    {p.swatches.map((s) => (
                      <span
                        key={s}
                        className="h-3 w-3 rounded-full ring-1 ring-black/10"
                        style={{ background: s }}
                      />
                    ))}
                  </div>
                </div>
                <div className="relative my-4 aspect-square overflow-hidden rounded-2xl bg-bone">
                  <Image
                    src={p.image}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="font-display text-lg">{p.name}</h3>
                    <p className="text-xs uppercase tracking-wider text-muted">
                      {p.category}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-lg">{p.price}</div>
                    <button className="text-xs font-semibold uppercase tracking-wider text-accent transition-colors hover:text-cocoa">
                      Add +
                    </button>
                  </div>
                </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
