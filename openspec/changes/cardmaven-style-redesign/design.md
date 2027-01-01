# Design

## Context

See `proposal.md` for motivation and scope. Rewardive is a Next.js 15 App Router + React 19 + Tailwind CSS v3 static marketing site (`src/app/page.tsx`, `src/app/privacy/page.tsx`, `src/app/terms/page.tsx`, `src/app/copyright/page.tsx`). `next-themes`, `lucide-react`, `class-variance-authority`, and `tailwind-merge` are already installed, and `src/components/theme-provider.tsx` exists though it is not yet mounted in `src/app/layout.tsx`.

Reference design audit captured directly from `https://cardmaven.in/` (desktop `1440×900` light & dark, mobile `390×844` dark) via Ardia CLI:
- Typography: `Google Sans Flex` (weights `300..800`, tight display tracking `-3.29px` at `73–76px` `h1`, `-1.90px` at `54.4px` `h2`, `41.6px`/`32px` mobile), fallback `Plus Jakarta Sans`, monospace `JetBrains Mono`.
- Header: `72px` desktop / `64px` mobile sticky bar directly on the primary color band (`#1a4fd0` on Card Maven), white brand mark & links, pill sun/moon theme toggle with sliding knob, clean mobile menu trigger.
- Hero: Full-bleed saturated brand band (`~670px` desktop), two-column asymmetric grid: left bold headline + subcopy + underlined active category chip grid (`Travel`, `Cashback`, `UPI`, etc.); right fanned 3-card stack + picked card name + rating + reward rate (lime) + annual fee + primary lime button + text actions.
- Editorial news/comparison rows: Horizontal ledger lines (`1px` subtle border) with large left-aligned brand-colored figures (`₹40,000`, `₹10,000`) and scannable headlines on the right.
- Tools grid: Seamless flush `3×2` color-blocked tiles (`0px` radius, `32px 43px` padding, high-contrast lime, deep ink, coral, soft tint, gold, and brand primary) with compact bottom-anchored CSS/SVG visual motifs.
- Editorial explainer ("We read the fine print"): Two-column split with a flat tilted-shadow document card showing lime marker-highlight bars on the left and bold headline + short copy + big stat pair on the right.
- Closing band & footer: Full-bleed electric lime band (`#c8f169` / `#b5e34f`) with deep ink (`#0c1433`) above a deep ink multi-column footer (`#0c1433` / `#060a18`) with white headings, soft periwinkle/slate links, social row, and disclaimer.

## Goals / Non-Goals

**Goals:**
- Translate Card Maven's bold editorial band rhythm, typographic hierarchy, flush color-blocked grid, and interactive hero picker into Rewardive's forest-green and electric-lime brand identity (derived from `src/components/images/logo.png`).
- Provide zero-flash light/dark mode switching using `next-themes` (`class` strategy) and CSS custom properties across every route.
- Keep zero new npm dependencies and preserve all existing store links, legal text, bank logo assets, and analytics wiring.
- Guarantee WCAG AA+ contrast in both light and dark modes, including dark-ink bank logos on light pill surfaces.

**Non-Goals:**
- Building new multi-page routes, backend endpoints, search indexes, or live card feeds (`TODO.md` remains separate future work).
- Rewriting legal content or altering Google Play / App Store URLs or Google Analytics configuration.
- Adding external animation libraries or heavy raster illustrations; micro-illustrations will be lightweight inline SVG/CSS.

## Decisions

### 1. Token Mapping: Card Maven Roles → Rewardive Green Identity
Keep Card Maven's semantic role structure and high-contrast rhythm, swapping the primary royal blue/navy for Rewardive's logo forest-green/deep-pine spectrum while retaining the signature lime, coral, and gold editorial block pops:

| Role | CSS Token | Light Value | Dark Value | Notes |
| --- | --- | --- | --- | --- |
| Primary Brand Band | `--rw-band` | `#14532d` | `#0f3d22` | Header & hero background |
| On-Band Primary Ink | `--rw-on-band` | `#ffffff` | `#f8faf8` | Hero headline, nav links |
| On-Band Muted Ink | `--rw-on-band-2` | `#d4e9dc` | `#b8d7c4` | Hero subcopy, disclosure |
| Electric Lime Highlight | `--rw-lime` | `#c8f169` | `#b5e34f` | Active underline, hero CTA, closing band, highlight bars |
| On-Lime / On-Bright Ink | `--rw-on-bright` | `#0f2414` | `#081710` | High-contrast ink on lime, coral, gold |
| Deep Pine-Ink | `--rw-deep` | `#081710` | `#040d09` | Footer & dark feature tile |
| Soft Green Tint | `--rw-tint` | `#e6f4ea` | `#12261c` | Soft editorial tile & callouts |
| Coral Pop | `--rw-coral` | `#ff8f6b` | `#e8876a` | Feature tile accent |
| Gold Pop | `--rw-gold` | `#ffd35c` | `#e8bf50` | Feature tile accent |
| Page Background | `--rw-bg` | `#ffffff` | `#07100c` | Main reading surface |
| Surface Soft | `--rw-surface-soft` | `#f4f8f5` | `#0d1b14` | Subtle card/callout backing |
| Primary Text | `--rw-text` | `#0c1610` | `#f2f7f4` | Headings & primary copy |
| Secondary Text | `--rw-text-2` | `#3d4f44` | `#b1c2b8` | Supporting paragraphs |
| Border Subtle | `--rw-border` | `rgb(12 22 16 / 0.10)` | `rgb(255 255 255 / 0.12)` | Horizontal ledger rules |
| Footer Text | `--rw-footer-text` | `#c5d8cc` | `#c5d8cc` | Footer links |
| Footer Muted | `--rw-footer-muted` | `#8ea898` | `#8ea898` | Tagline & disclaimer |

*Alternative considered*: Adopting Card Maven's exact `#1a4fd0` blue. Rejected per user preference to preserve Rewardive's forest-green logo identity while keeping Card Maven's design grammar.

### 2. Font Loading Strategy
Verified against installed `node_modules/next/dist/compiled/@next/font/dist/google/font-data.json`: `Google Sans Flex` is **not** available in Next.js 15's `next/font/google` registry, while `Plus Jakarta Sans` and `JetBrains Mono` **are** available.
- Self-host `Plus Jakarta Sans` (`--font-jakarta`) and `JetBrains Mono` (`--font-mono`) via `next/font/google` in `src/app/layout.tsx`.
- Load `Google Sans Flex` (`opsz,wght@6..144,300..800`) via a `<link rel="stylesheet">` tag in `<head>` (matching Card Maven) and set CSS stack: `'Google Sans Flex', var(--font-jakarta), system-ui, -apple-system, sans-serif`.
- This guarantees zero Next.js build failures if `Google Sans Flex` isn't in the bundled font map, instant self-hosted `Plus Jakarta Sans` rendering if Google Fonts is blocked/offline, and exact Card Maven typography online.

*Alternative considered*: Removing `Google Sans Flex` completely and using only `Plus Jakarta Sans`. Keeping the stylesheet link gives authentic Card Maven character while `Plus Jakarta Sans` protects CLS and offline builds.

### 3. Dark Mode Integration (`next-themes`)
- Mount `ThemeProvider` (`attribute="class"`, `defaultTheme="system"`, `enableSystem`, `disableTransitionOnChange={false}`) in `src/app/layout.tsx` with `suppressHydrationWarning` on `<html>`.
- Update Tailwind `darkMode: ["class"]` (already configured in `tailwind.config.ts`) and map shadcn HSL variables (`--background`, `--foreground`, `--border`, etc.) alongside `--rw-*` tokens under `:root` and `.dark`.
- Replace `DropdownMenu`-based `ModeToggle` (`src/components/mode-toggle.tsx`) with a compact pill switch inspired by Card Maven's header toggle (`role="switch"`, `aria-checked`, `aria-label="Dark mode"`, sliding circular knob with `Sun`/`Moon` icons from `lucide-react`, mounted-state guard to prevent hydration mismatch).
- For `SupportedBanks`, render every bank and network logo inside a crisp light neutral pill (`bg-white` / `bg-[#f6f9f7]`, `border border-black/5`) so dark-wordmark SVGs (`HDFC`, `Axis`, `SBI`, `Amex`, etc.) remain 100% legible in dark mode without distorting brand colors.

### 4. Interactive Hero Spend-Category Picker Architecture
- Keep curated category/card examples as a typed static data array inside `src/components/hero-section.tsx` (or a small companion file `src/lib/hero-categories.ts` if cleaner for readability):
  - Categories: `Groceries`, `Travel`, `Cashback`, `Dining`, `UPI`, `Fuel`, `Shopping`, `Bills`
  - Each category holds 1–3 illustrative card picks (`name`, `bestFor`, `rewardRate`, `feeOrNote`, `cardStyle` CSS gradient + subtle network badge) clearly labeled as illustrative examples.
  - Default active category: `Groceries` (featuring `HSBC Live+` to echo the existing DMart use-case story cohesively).
- Render fanned CSS card stack (3 tilted credit-card divs using pure CSS gradients, chip rectangle, embossed-style typography, subtle drop shadow—no copyrighted bank card raster photos needed).
- Interactive chips use `<button type="button" aria-pressed={isActive}>` with a `2px`/`3px` electric-lime underline on the active chip. `Show next pick` button cycles `pickIndex` modulo `picks.length`.
- Google Play & App Store badges sit cleanly right inside the hero left/right CTA row (preserving existing URLs `play.google.com/store/apps/details?id=app.rewardive` and `apps.apple.com/in/app/rewardive/id6756065738`).

### 5. Section Composition & Anchor Hygiene
Update `src/app/page.tsx` to drop the legacy `<Divider />` light-gray spacer bars so full-bleed bands (`hero` → `stats` → `use-case` → `features` → `how-it-works` → `banks` → `faq` → `lime CTA` → `deep pine footer`) transition cleanly just like Card Maven.
Update `Navbar` and `Footer` section links from `#features` to `/#features` (or keep root-relative `/#...`) so clicking nav items from `/privacy`, `/terms`, or `/copyright` returns directly to the homepage section.

### 6. Flush Color-Blocked Features Grid
Expand the existing 4 features in `src/components/features-grid.tsx` to 6 cohesive Rewardive capabilities arranged in a seamless `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0` full-bleed band (matching Card Maven's 6-tile grid):
1. **Bank-Specific Offers** — Electric Lime (`--rw-lime` / `--rw-on-bright`) with merchant-pill mini visual
2. **UPI QR MCC Scanner** — Deep Pine (`--rw-deep` / `#ffffff`) with minimal inline QR-code SVG graphic
3. **Vouchers & Discounts** — Coral (`--rw-coral` / `--rw-on-bright`) with ticket-stub savings visual
4. **Compare Rewards** — Soft Green Tint (`--rw-tint` / `--rw-text`) with mini side-by-side card rate visual
5. **Real-Time Offer Alerts** — Gold (`--rw-gold` / `--rw-on-bright`) with clean alert badge motif
6. **AI-Powered Search** — Forest Green (`--rw-band` / `#ffffff`) with stacked check-card motif

## Risks / Trade-offs

- **Illustrative card data accuracy** → Card rewards/fees change frequently; keep hero & DMart example copy clearly labeled as illustrative examples and add a brief disclaimer mirroring the Terms of Service ("Offers and reward rates vary by issuer terms").
- **`Google Sans Flex` availability via Google Fonts CDN** → Mitigated by self-hosting `Plus Jakarta Sans` via `next/font/google` as the immediate CSS fallback so the site builds cleanly and looks cohesive even offline.
- **Dark-mode bank logo legibility** → Mitigated by placing all bank/network marks on consistent light neutral tile backings (`bg-white`) in both modes rather than inverting brand logos.
- **Hydration mismatch on theme toggle** → Mitigated by rendering a stable placeholder button state until client mount (`useEffect` mounted flag) while keeping `suppressHydrationWarning` on `<html>`.
- **Contrast on Coral (`#ff8f6b`) & Gold (`#ffd35c`) tiles** → Mitigated by enforcing deep pine-ink (`#0f2414` / `#081710`, contrast ratio `> 7.5:1` on coral and `> 12:1` on gold) for all text inside those tiles.
- **Pre-existing `npm` vulnerabilities reported by GitHub on push** → Out of scope for this visual redesign; note separately if the user wants dependency auditing later.

## Migration Plan

1. Implement tokens, font loading, and `ThemeProvider` in `layout.tsx`, `globals.css`, `tailwind.config.ts`, and `mode-toggle.tsx`.
2. Update shared chrome (`navbar.tsx`, `footer.tsx`) with root-relative anchor links.
3. Redesign homepage sections (`hero-section.tsx`, `stats-bar.tsx`, `use-case.tsx`, `features-grid.tsx`, `how-it-works.tsx`, `supported-banks.tsx`, `faq-section.tsx`, `cta-section.tsx`, `page.tsx`).
4. Align legal pages (`privacy`, `terms`, `copyright`) with semantic tokens and narrower editorial reading container.
5. Verify with `npm run lint`, `npm run build`, and visual inspection in Ardia CLI across `1440px` light, `1440px` dark, and `390px` mobile viewports.
6. Rollback strategy: tag `pre-redesign-2027-01-01` preserves the exact pre-redesign state on `origin` and locally.
