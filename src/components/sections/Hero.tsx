"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import BlurText from "@/components/BlurText";

const rise: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut", delay: 0.1 * i },
  }),
};

/**
 * Hero — cinematic full-bleed.
 *
 * Background: full-section photograph of the Chesterfield in its atelier
 * setting. The image is already styled — dark cocoa wall, centered sofa,
 * visible floor — so it carries the composition by itself.
 *
 * Foreground: cream text positioned on the LEFT third, with a left-to-right
 * darkening gradient ensuring the headline always has contrast regardless
 * of viewport crop. The sofa remains the centerpiece on the right.
 */
export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-cocoa-deep">
      {/* Background image — full-bleed, shifted right so the sofa clears the text column */}
      <Image
        src="/hero-bg.png"
        alt="Tufted brown leather Chesterfield sofa in a moody atelier setting"
        fill
        priority
        sizes="100vw"
        className="scale-110 object-cover object-right translate-x-[6%]"
      />

      {/* Left-to-right darkening overlay — guarantees the headline reads */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-cocoa-deep via-cocoa-deep/65 to-cocoa-deep/15"
      />

      {/* Subtle top + bottom darkening — anchors the navbar and floor */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-cocoa-deep/40 via-transparent to-cocoa-deep/45"
      />

      <Container className="relative z-10 py-32 md:py-40">
        <div className="max-w-xl">
          {/* Eyebrow badge */}
          <motion.span
            custom={0}
            variants={rise}
            initial="hidden"
            animate="show"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-cream/20 bg-cream/5 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.22em] text-cream/85 backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Heirloom Wood Atelier
          </motion.span>

          {/* Animated headline */}
          <h1 className="mt-6 font-display text-[clamp(2.5rem,5.4vw,4.75rem)] font-light leading-[1.04] tracking-tight text-cream">
            <BlurText
              as="span"
              text="Crafted Best"
              animateBy="words"
              delay={130}
              stepDuration={0.4}
              easing={[0.22, 1, 0.36, 1]}
            />
            <BlurText
              as="span"
              text="Wood Collection"
              animateBy="words"
              delay={130}
              stepDuration={0.4}
              easing={[0.22, 1, 0.36, 1]}
              className="italic text-accent"
            />
            <BlurText
              as="span"
              text="For You"
              animateBy="words"
              delay={130}
              stepDuration={0.4}
              easing={[0.22, 1, 0.36, 1]}
            />
          </h1>

          {/* Description */}
          <motion.p
            custom={2}
            variants={rise}
            initial="hidden"
            animate="show"
            className="mt-6 max-w-md text-sm leading-relaxed text-cream/75 sm:text-base"
          >
            Each Cozae piece is hand-finished from sustainably sourced timber —
            shaped to live in your home for generations, not seasons.
          </motion.p>

          {/* CTAs */}
          <motion.div
            custom={3}
            variants={rise}
            initial="hidden"
            animate="show"
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button variant="light" size="lg" href="#products">
              Shop Now →
            </Button>
            <Button variant="ghost" size="lg" href="#featured">
              Explore Collection
            </Button>
          </motion.div>

          {/* Inline credentials — minimal, dark-bg friendly */}
          <motion.div
            custom={4}
            variants={rise}
            initial="hidden"
            animate="show"
            className="mt-12 flex items-center gap-6 border-t border-cream/15 pt-6 sm:gap-9"
          >
            <Stat value="120+" label="Artisan pieces" />
            <Divider />
            <Stat value="35yr" label="Workshop legacy" />
            <Divider />
            <Stat value="4.9★" label="Client rating" />
          </motion.div>
        </div>
      </Container>

      {/* Bottom-right floating credential — overlaps the sofa scene like a museum label */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="absolute bottom-8 right-6 z-10 hidden items-center gap-3 rounded-2xl bg-cream/95 px-4 py-3 shadow-2xl backdrop-blur md:flex lg:bottom-12 lg:right-12"
      >
        <span className="grid h-9 w-9 place-items-center rounded-full bg-cocoa text-cream">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 13l4 4L19 7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <div className="leading-tight">
          <div className="text-sm font-semibold text-ink">Solid timber</div>
          <div className="text-xs text-muted">50-year guarantee</div>
        </div>
      </motion.div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-xl text-cream sm:text-2xl">{value}</div>
      <div className="text-[10px] uppercase tracking-wider text-cream/60 sm:text-xs">
        {label}
      </div>
    </div>
  );
}

function Divider() {
  return <div className="h-8 w-px bg-cream/20" />;
}
