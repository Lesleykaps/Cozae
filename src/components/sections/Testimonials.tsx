"use client";

import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import ScrollVelocity from "@/components/ScrollVelocity";

const avatars = [
  "#c97b3d",
  "#3d2817",
  "#8a5a30",
  "#5a3b22",
  "#e0a48a",
];

export function Testimonials() {
  return (
    <section className="bg-bone pb-24 lg:pb-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="grid items-center gap-10 rounded-[2rem] border border-ink/5 bg-white/60 p-10 md:grid-cols-2 md:p-14"
        >
          <div>
            <ScrollReveal
              baseOpacity={0.15}
              baseRotation={0}
              blurStrength={6}
              containerClassName="!my-0"
              textClassName="font-display !text-4xl md:!text-5xl !font-normal !leading-[1.1] tracking-tight text-ink"
            >
              Rated by clients, trusted in their homes.
            </ScrollReveal>
            <p className="mt-4 max-w-md text-sm text-muted">
              Over 2,400 verified reviews. Every Cozae order ships with a
              50-year structural guarantee.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-3">
                {avatars.map((c, i) => (
                  <span
                    key={i}
                    className="grid h-10 w-10 place-items-center rounded-full ring-2 ring-bone"
                    style={{ background: c }}
                  >
                    <span className="text-xs font-semibold text-white">
                      {String.fromCharCode(65 + i)}
                    </span>
                  </span>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-accent">
                  {"★★★★★".split("").map((s, i) => (
                    <span key={i}>{s}</span>
                  ))}
                </div>
                <p className="text-xs text-muted">
                  4.9 from 2,418 client reviews
                </p>
              </div>
            </div>
          </div>

          <figure className="relative rounded-3xl bg-bone p-8">
            <svg
              className="absolute -top-4 left-6 h-10 w-10 text-accent"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M7 7h4v4H8c0 3 1 5 4 6v3c-5-1-8-4-8-9V7zm9 0h4v4h-3c0 3 1 5 4 6v3c-5-1-8-4-8-9V7z" />
            </svg>
            <blockquote className="font-display text-xl leading-relaxed text-ink">
              &ldquo;The Halden Lounge has anchored our reading nook for two
              winters and the leather has only gotten better. Worth every
              penny.&rdquo;
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span
                className="grid h-10 w-10 place-items-center rounded-full bg-cocoa text-xs font-semibold text-cream"
                aria-hidden
              >
                LK
              </span>
              <div>
                <div className="text-sm font-semibold">Lena Kovač</div>
                <div className="text-xs text-muted">Verified buyer · Ljubljana</div>
              </div>
            </figcaption>
          </figure>
        </motion.div>
      </Container>

      {/* Velocity-reactive testimonial marquee — scroll speed bends the type */}
      <div className="mt-16 border-y border-cocoa/10 py-6">
        <ScrollVelocity
          texts={[
            "Heirloom quality ✦ Worth every penny ✦ Built to last 50 years ✦",
            "Solid timber ✦ Flawless craftsmanship ✦ Trusted in 2,400 homes ✦",
          ]}
          velocity={60}
          numCopies={6}
          className="text-cocoa/80 font-display italic"
          scrollerClassName="!text-2xl md:!text-4xl !font-normal !drop-shadow-none"
        />
      </div>
    </section>
  );
}
