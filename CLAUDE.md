@AGENTS.md

# Cozae — project context

High-end **wooden furniture brand** landing page. Stack: Next.js 16 (App Router) + TS + Tailwind v4 + Framer Motion. Design goal: clean, modern, premium; warm wood aesthetic based on a brown/cream reference.

## Palette & type
Tokens live in `src/app/globals.css` under `@theme`:
- `cocoa` `#3d2817`, `cocoa-deep` `#2a1b0e`, `cocoa-soft` `#5a3b22`
- `cream` `#f5eee0`, `cream-soft` `#ebe1cd`, `bone` `#faf6ec` (page bg)
- `accent` (terracotta) `#c97b3d`, `ink` `#1a1410`, `muted` `#7a6a55`
- Fonts: `font-display` = Fraunces (serif headings), body = Inter

## Structure
- `src/app/page.tsx` composes sections from `src/components/sections/*`
  (Navbar, Hero, Featured, Products, FlashSale, Testimonials, Faq, Footer)
- UI primitives in `src/components/ui/*` (Button, Accordion, SunBadge, Container)
- Placeholder furniture photos: curated Unsplash IDs in `src/lib/images.ts`
  (domain whitelisted in `next.config.ts`)
- `cn` helpers: `src/lib/cn.ts` (simple join) AND `src/lib/utils.ts` (clsx+twMerge, for React Bits)

## React Bits via shadcn MCP — IN PROGRESS
The shadcn MCP is registered in `.mcp.json`; React Bits registry is wired in
`components.json` as `@react-bits` → `https://reactbits.dev/r/{name}`.
Add components like: `npx shadcn@latest add @react-bits/SplitText-TS-TW`
(or via the `mcp__shadcn__*` MCP tools).

**Planned React Bits work (user wants all four):**
1. Animated headline text (SplitText / BlurText) for the Hero headline
2. Animated background (Aurora / Threads / Silk) behind the Hero, tinted cocoa
3. Spotlight/Tilted product cards for the Our Products grid
4. Scroll-reveal + testimonial marquee effects

Verify the `mcp__shadcn__*` tools are actually loaded before assuming — then
browse React Bits and integrate in the cocoa palette. Run `npm run build` to verify.

## Current hero
Two-column layout (content left, portrait lifestyle image right with warm glow
accents + floating "Solid timber / 50-year guarantee" chip), adapted from a
21st.dev Magic component. Ripe for the React Bits upgrades above.
