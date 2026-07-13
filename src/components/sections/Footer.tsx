"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

// Animated WebGL aurora — lives here against the cocoa-deep bg where it
// reads as intentional ambient motion instead of fighting a cream palette.
const Aurora = dynamic(() => import("@/components/Aurora"), { ssr: false });

const productLinks = ["Sofas", "Chairs", "Tables", "Lighting", "Storage"];
const resourceLinks = ["Lookbook", "Care Guide", "FAQ"];
const featureLinks = [
  "Heirloom Series",
  "Atelier Releases",
  "Made to Order",
  "Workshop Tours",
];
const companyLinks = ["About", "Journal", "Press", "Careers"];

export function Footer() {
  return (
    <footer
      id="newsletter"
      className="relative overflow-hidden bg-cocoa-deep text-cream"
    >
      {/* Decorative corner brackets — matches the framed feel of the reference */}
      <CornerBrackets />

      {/* Aurora — sits behind the top CTA area, masked so it doesn't bleed
          into the link-columns area below */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[480px] opacity-60 [mask-image:radial-gradient(ellipse_90%_75%_at_50%_35%,black_45%,transparent_90%)]"
      >
        <Aurora
          colorStops={["#c97b3d", "#8a5a30", "#c97b3d"]}
          amplitude={1.1}
          blend={0.6}
          speed={0.5}
        />
      </div>

      <Container className="relative">
        {/* Top: CTA */}
        <div className="relative z-10 flex flex-col items-center pt-24 pb-16 text-center md:pt-32">
          <span className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.22em] text-cream/80 ring-1 ring-cream/15">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Atelier Access
          </span>

          <h2 className="mt-8 max-w-3xl font-display text-4xl font-light leading-[1.1] tracking-tight md:text-6xl">
            Ready to bring{" "}
            <span className="italic text-accent">heirloom</span> craft into your
            home?
          </h2>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button variant="light" size="md" href="#products">
              Shop Collection
            </Button>
            <Button variant="ghost" size="md" href="#featured">
              Book a Visit
            </Button>
          </div>
        </div>

        {/* Middle: brand + contact + link columns */}
        <div className="grid gap-12 border-t border-cream/10 py-14 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-cream/15 ring-1 ring-cream/20">
                <span className="font-display text-base font-semibold">C</span>
              </span>
              <span className="font-display text-xl">Cozae</span>
            </Link>

            <ul className="mt-6 space-y-3 text-sm text-cream/70">
              <li className="flex items-start gap-2.5">
                <IconPin className="mt-0.5 h-4 w-4 shrink-0 text-cream/50" />
                <span>
                  Mestni trg 12, 1000 Ljubljana,
                  <br />
                  Slovenia
                </span>
              </li>
              <li className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href="tel:+38612345678"
                  className="flex items-center gap-2.5 transition-colors hover:text-cream"
                >
                  <IconPhone className="h-4 w-4 text-cream/50" />
                  +386 1 234 5678
                </a>
                <a
                  href="mailto:atelier@cozae.com"
                  className="flex items-center gap-2.5 transition-colors hover:text-cream"
                >
                  <IconMail className="h-4 w-4 text-cream/50" />
                  atelier@cozae.com
                </a>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
            <FooterColumn title="Product" items={productLinks} />
            <FooterColumn title="Resources" items={resourceLinks} />
            <FooterColumn title="Features" items={featureLinks} />
            <FooterColumn title="Company" items={companyLinks} />
          </div>
        </div>

        {/* Bottom: socials + legal */}
        <div className="flex flex-col-reverse items-start justify-between gap-6 border-t border-cream/10 py-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <SocialLink href="#" label="LinkedIn">
              <IconLinkedIn className="h-4 w-4" />
            </SocialLink>
            <SocialLink href="#" label="Instagram">
              <IconInstagram className="h-4 w-4" />
            </SocialLink>
            <SocialLink href="#" label="Pinterest">
              <IconPinterest className="h-4 w-4" />
            </SocialLink>
          </div>

          <div className="flex items-center gap-6 text-xs text-cream/60">
            <a href="#" className="transition-colors hover:text-cream">
              Terms of Service
            </a>
            <a href="#" className="transition-colors hover:text-cream">
              Privacy Policy
            </a>
          </div>
        </div>

        {/* Copyright line + giant watermark */}
        <div className="relative border-t border-cream/10 pt-10">
          <p className="text-center text-xs text-cream/60">
            © {new Date().getFullYear()} Cozae Atelier. All rights reserved.
          </p>

          <div
            aria-hidden
            className="pointer-events-none select-none mt-2 -mb-[8%] overflow-hidden text-center"
          >
            <span className="block font-display font-medium leading-none tracking-tight text-[clamp(7rem,22vw,20rem)] text-cream/[0.04]">
              COZAE
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-medium text-cream">{title}</h3>
      <ul className="flex flex-col gap-2.5 text-sm text-cream/65">
        {items.map((i) => (
          <li key={i}>
            <a href="#" className="transition-colors hover:text-cream">
              {i}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded-full bg-cream/10 text-cream/75 ring-1 ring-cream/10 transition-colors hover:bg-cream hover:text-cocoa"
    >
      {children}
    </a>
  );
}

/* ---------- decorative corner brackets ---------- */

function CornerBrackets() {
  const base =
    "pointer-events-none absolute h-16 w-16 border-cream/15 hidden md:block";
  return (
    <>
      <div className={`${base} left-6 top-6 border-l border-t`} />
      <div className={`${base} right-6 top-6 border-r border-t`} />
      <div className={`${base} left-6 bottom-6 border-l border-b`} />
      <div className={`${base} right-6 bottom-6 border-r border-b`} />
    </>
  );
}

/* ---------- inline icons (no extra dep) ---------- */

type IconProps = { className?: string };

function IconPin({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function IconPhone({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconMail({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="m4 7 8 6 8-6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconLinkedIn({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5ZM3 9.5h4v11H3v-11Zm6.5 0h3.8v1.5h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V20.5H18v-4.85c0-1.16-.02-2.65-1.62-2.65-1.62 0-1.87 1.27-1.87 2.57V20.5H10.5v-11Z" />
    </svg>
  );
}

function IconInstagram({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

function IconPinterest({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 0-2.9.2-.8 1.3-5.4 1.3-5.4s-.3-.7-.3-1.7c0-1.6.9-2.8 2.1-2.8 1 0 1.5.75 1.5 1.65 0 1-.65 2.5-.98 3.9-.28 1.18.58 2.14 1.73 2.14 2.07 0 3.66-2.18 3.66-5.34 0-2.79-2-4.74-4.87-4.74-3.32 0-5.27 2.49-5.27 5.06 0 1 .39 2.07.87 2.66.1.12.11.22.08.34l-.33 1.34c-.05.22-.18.27-.4.17-1.48-.69-2.4-2.85-2.4-4.59 0-3.74 2.71-7.17 7.83-7.17 4.11 0 7.31 2.93 7.31 6.85 0 4.09-2.58 7.38-6.16 7.38-1.2 0-2.34-.62-2.72-1.36l-.74 2.83c-.27 1.03-1 2.32-1.49 3.1A10 10 0 1 0 12 2Z" />
    </svg>
  );
}
