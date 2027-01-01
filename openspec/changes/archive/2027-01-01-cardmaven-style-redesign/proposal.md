# Proposal

## Why

Rewardive's current website uses a muted, minimal light-only layout (white background, charcoal text, thin hairline dividers, and muted gray labels) that under-expresses the product's core strength—instant, high-contrast credit card reward guidance for Indian shoppers. Redesigning it with the bold editorial fintech design language observed on `https://cardmaven.in/`—adapted to Rewardive's forest-green and electric-lime brand identity, plus light/dark theme support and an interactive hero spend-category picker—gives visitors an immediately memorable, scannable, and action-oriented landing experience while keeping legal pages and existing routes consistent.

## What Changes

- **Design System & Theme Foundation**: Replace the current light-only neutral palette and `Inter` + `Playfair Display` pairing with a Card Maven–inspired token architecture (`--rw-*` semantic tokens wired into Tailwind and CSS variables) using `Google Sans Flex` as primary display/body font (with `Plus Jakarta Sans` and system fallbacks), `JetBrains Mono` for numeric figures/MCC codes, sharp editorial radii (`6px`–`12px`), flat layered surfaces with subtle shadow tokens, and light/dark mode support via `next-themes` (`class` strategy with system preference fallback).
- **Green Brand Adaptation**: Map Card Maven's structural color roles to Rewardive's logo palette:
  - Primary hero/header band: deep forest green (light `#14532d` / dark `#0f3d22`) with crisp white text
  - Electric lime highlight: `#c8f169` (dark `#b5e34f`) with deep pine ink `#0f2414` for active underlines, primary CTAs, and the closing community/download band
  - Deep pine-ink footer & dark surface blocks: `#081710` (dark `#040d09`)
  - Saturated editorial feature tiles: electric lime (`#c8f169`), deep pine-ink (`#081710`), coral (`#ff8f6b`), soft green tint (`#e6f4ea` / dark `#12261c`), gold (`#ffd35c`), and primary forest green (`#14532d`)
- **Persistent Brand-Band Header & Theme Toggle**: Restyle `Navbar` to sit seamlessly inside the forest-green band with crisp white wordmark/links, a compact pill-style sun/moon dark-mode switch inspired by Card Maven's header toggle, a mobile drawer menu, and preserved anchor navigation (`#features`, `#how-it-works`, `#faq`, `#download`).
- **Interactive Hero with Spend-Category Picker**: Replace the centered minimal hero with Card Maven's bold two-column editorial hero inside the full-bleed forest-green band—tightly tracked display headline, subcopy, clickable spend-category selector chips (e.g., Groceries, Travel, Cashback, Dining, UPI, Fuel, Shopping, Bills) with lime active underline, and a live preview panel on the right showing a fanned visual card stack, example best-pick card, reward rate, annual fee/savings highlight, "Show next pick" cycling, and Google Play / App Store download CTAs.
- **Editorial Landing Page Sections**:
  - **Stats Strip**: High-impact tabular numeric strip integrated cleanly without excessive hairline dividers.
  - **Real-World Scenario & Offer Highlights**: Restyle `UseCase` as an editorial split comparison row ("DMart grocery checkout" example) in the style of Card Maven's high-contrast news/impact rows with large tabular figures (`10%`, `₹250 saved`).
  - **Color-Blocked Features Grid**: Transform `FeaturesGrid` into a seamless 6-tile (or 2×2 / 3×2 responsive) full-bleed color-blocked grid (`Bank-Specific Offers`, `UPI QR MCC Scanner`, `Vouchers & Discounts`, `Real-Time Offer Alerts`, `AI-Powered Search`, `Compare Rewards`) with bold contrast typography and minimal CSS/SVG micro-illustrations—zero border-radius flush blocks matching Card Maven's tools grid.
  - **How It Works Split Editorial Block**: Present the 4-step QR → MCC → Offers → Save flow with an editorial document/highlight visual (lime marker-highlight lines on a crisp card) on one side and tight bold copy + numbered steps on the other.
  - **Supported Banks & Networks Showcase**: Restyle `SupportedBanks` with clean high-contrast tiles that remain legible in both light and dark modes (light pill backing for dark bank logos in dark mode).
  - **Common Questions Grid / Accordion**: Refresh `FAQSection` with high-contrast two-column scannable layout or accessible accordion matching the new typography and border tokens.
  - **Lime Closing CTA Band & Deep Pine Footer**: Replace the light gray `CTASection` with a full-bleed electric-lime band (`#c8f169` with `#0f2414` ink) featuring the download headline, store badges, and contact email; restyle `Footer` as a deep pine-ink multi-column footer (`#081710`) with brand blurb, navigation columns, social links, and disclaimer.
- **Consistent Legal Pages**: Update `/privacy`, `/terms`, and `/copyright` to consume the new semantic design tokens, typography, and dark-mode contrast rules cleanly without changing legal content.
- **Accessibility & Responsive Polish**: Ensure keyboard navigation, visible focus rings, `aria-pressed`/`aria-checked` states for category chips and theme switch, `prefers-reduced-motion` safety, WCAG AA+ contrast in both light and dark modes, and mobile-first responsiveness (`390px` through `1440px+`).
- **Out of Scope**: New multi-page routes (such as card directory, voucher browser, or live backend APIs from `TODO.md`), affiliate links, real-time gold/devaluation feeds, or replacing real store download links.

## Capabilities

### New Capabilities
- `design-system`: Semantic color, typography, spacing, radius, shadow, and motion tokens plus light/dark theme switching via `next-themes`, adapting Card Maven's bold editorial fintech aesthetic to Rewardive's forest-green and lime brand palette.
- `landing-page-experience`: Bold full-bleed editorial homepage featuring the brand-band header, interactive spend-category hero preview, tabular impact/use-case comparison, flush color-blocked feature tiles, editorial how-it-works showcase, theme-safe bank logo showcase, accessible FAQ, lime closing CTA band, and deep pine-ink footer.
- `legal-pages-theming`: Consistent visual styling, typography, spacing, and light/dark mode contrast across `/privacy`, `/terms`, and `/copyright` without altering legal text.

### Modified Capabilities
<!-- None; this repository has no existing specs under openspec/specs/. -->

## Impact

- **Affected files**:
  - `src/app/layout.tsx` (font loading, `ThemeProvider`, metadata theme color, `suppressHydrationWarning`)
  - `src/app/globals.css` (CSS variables for light & dark themes, semantic `--rw-*` tokens, base typography)
  - `tailwind.config.ts` (font families, custom semantic color/radius/shadow utilities)
  - `src/app/page.tsx` (section composition without legacy light-only dividers)
  - `src/components/navbar.tsx` (forest-green band header + compact theme toggle switch)
  - `src/components/mode-toggle.tsx` (replaced or refactored into Card Maven–style pill switch)
  - `src/components/theme-provider.tsx` (wired into root layout)
  - `src/components/hero-section.tsx` (interactive spend-category picker + preview card stack)
  - `src/components/stats-bar.tsx` (editorial tabular figures strip)
  - `src/components/use-case.tsx` (high-contrast real-example comparison rows)
  - `src/components/features-grid.tsx` (flush color-blocked editorial tiles)
  - `src/components/how-it-works.tsx` (editorial highlight card + 4-step flow)
  - `src/components/supported-banks.tsx` (dark-mode-safe logo cards)
  - `src/components/faq-section.tsx` (editorial FAQ layout + accessible contrast)
  - `src/components/cta-section.tsx` (full-bleed lime band)
  - `src/components/footer.tsx` (deep pine-ink multi-column footer)
  - `src/app/privacy/page.tsx`, `src/app/terms/page.tsx`, `src/app/copyright/page.tsx` (token/theme alignment)
- **Dependencies**: No new npm packages required (`next-themes`, `lucide-react`, `tailwindcss`, `class-variance-authority` are already installed). `Google Sans Flex` and `JetBrains Mono` will be loaded via `next/font/google` (with graceful fallback to `Plus Jakarta Sans` if `Google Sans Flex` is unavailable in the installed `next/font/google` version).
- **APIs / Data**: Static client-side curated spend-category examples only; no backend or external API calls added.
