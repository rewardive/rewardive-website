# Tasks

## 1. Design Tokens, Fonts, and Theme Infrastructure

- [x] 1.1 Update `src/app/globals.css` with `--rw-*` semantic color, surface, border, and editorial tile tokens for `:root` (light) and `.dark` (dark), align shadcn HSL variables to the forest-green/deep-pine palette, add `prefers-reduced-motion` safety rules, and verify light/dark tokens resolve cleanly with no CSS syntax errors.
- [x] 1.2 Update `tailwind.config.ts` to expose `font-sans`, `font-heading`, `font-mono`, and semantic `rw-*` color/radius/shadow utilities mapped to CSS variables, and verify `npx tsc --noEmit` passes.
- [x] 1.3 Update `src/app/layout.tsx` to self-host `Plus Jakarta Sans` (`--font-jakarta`) and `JetBrains Mono` (`--font-mono`) via `next/font/google`, load `Google Sans Flex` via stylesheet `<link>` with `Plus Jakarta Sans` fallback, mount `ThemeProvider` (`attribute="class"`, `defaultTheme="system"`, `enableSystem`) with `suppressHydrationWarning` on `<html>`, and verify `npm run build` compiles without font errors.
- [x] 1.4 Refactor `src/components/mode-toggle.tsx` into a compact Card Maven–style pill sun/moon switch (`role="switch"`, `aria-checked`, `aria-label="Dark mode"`, mounted-state guard against hydration warnings) and verify toggling flips the `dark` class on `<html>` and persists across reload.

## 2. Shared Brand-Band Navigation & Footer

- [x] 2.1 Restyle `src/components/navbar.tsx` as a sticky forest-green brand-band header (`--rw-band`) with white wordmark/links, root-relative anchors (`/#features`, `/#how-it-works`, `/#faq`, `/#download`), the pill `ModeToggle`, a high-contrast lime `Download App` button, and an accessible mobile drawer; verify desktop (`1440px`) and mobile (`390px`) behavior including link navigation and drawer close on selection.
- [x] 2.2 Restyle `src/components/footer.tsx` as a deep pine-ink multi-column footer (`--rw-deep`) with brand tagline, Product and Legal link columns using root-relative section anchors, social links, copyright notice, and an independent-platform disclaimer; verify all links and contrast in both light and dark modes.

## 3. Hero & Homepage Editorial Sections

- [x] 3.1 Create curated illustrative spend-category data (`src/lib/hero-categories.ts`) for `Groceries`, `Travel`, `Cashback`, `Dining`, `UPI`, `Fuel`, `Shopping`, and `Bills` (with 1–3 example picks each, defaulting to `Groceries` / `HSBC Live+`) and verify TypeScript types pass via `npx tsc --noEmit`.
- [x] 3.2 Redesign `src/components/hero-section.tsx` as a full-bleed forest-green two-column hero with bold tight-tracked headline, subcopy, clickable spend-category chips (`aria-pressed` + lime active underline), fanned CSS 3-card stack, live best-pick preview card with `Show next pick` cycling, illustrative-example disclaimer, and Google Play / App Store badges pointing to exact production URLs; verify keyboard switching, cycling, and `390px` vertical stacking without horizontal overflow.
- [x] 3.3 Restyle `src/components/stats-bar.tsx` as a crisp editorial tabular-nums strip (`500+`, `10K+`, `50+`, `100%`) and `src/components/use-case.tsx` as horizontal ledger-style DMart comparison rows contrasting `HSBC Live+` (`10%`, `~₹250` saved) against `Amazon Pay ICICI` (`1%`, `~₹25` saved); verify readability and tabular alignment in both light and dark modes.
- [x] 3.4 Redesign `src/components/features-grid.tsx` into a seamless full-bleed `3×2` (desktop) / `2×3` (tablet) / `1×6` (mobile) flush color-blocked grid (`Bank-Specific Offers`, `UPI QR MCC Scanner`, `Vouchers & Discounts`, `Compare Rewards`, `Real-Time Offer Alerts`, `AI-Powered Search`) using lime, deep pine, coral, soft green tint, gold, and forest green tiles with lightweight inline SVG/CSS motifs; verify WCAG AA contrast on every tile in both themes.
- [x] 3.5 Redesign `src/components/how-it-works.tsx` as a two-column editorial explainer pairing a flat document-style visual with electric-lime highlight bars against the numbered 4-step QR → MCC → Offers → Save flow, keeping `#how-it-works` anchor working and verifying light/dark legibility.
- [x] 3.6 Update `src/components/supported-banks.tsx` so card networks and all bank logos sit on consistent light neutral tile backings (`bg-white` / crisp border) and verify every logo remains legible with dark mode enabled.
- [x] 3.7 Refresh `src/components/faq-section.tsx` with Card Maven–inspired editorial typography, spacing, and accessible focus rings while preserving all 4 existing Rewardive FAQ Q&As; verify keyboard navigation and light/dark contrast.
- [x] 3.8 Redesign `src/components/cta-section.tsx` as a full-bleed electric-lime `#download` band (`--rw-lime` / `--rw-on-bright`) preserving exact Google Play/App Store URLs and `rewardive@gmail.com`, and update `src/app/page.tsx` to remove legacy `<Divider />` spacers and compose the full-bleed band rhythm; verify seamless section transitions top-to-bottom.

## 4. Legal Pages Alignment

- [x] 4.1 Update `src/app/privacy/page.tsx`, `src/app/terms/page.tsx`, and `src/app/copyright/page.tsx` to use the redesigned semantic tokens, narrow `max-w-[760px]` editorial reading container, crisp heading hierarchy, and themed callout boxes while preserving all existing legal copy, dates, and `legal@rewardive.app` contact details; verify light/dark contrast and navbar `/#...` links back to homepage.

## 5. Verification & Visual QA

- [x] 5.1 Run `npm run lint && npm run build` and verify zero ESLint or Next.js build errors.
- [x] 5.2 Serve the production build locally and inspect via Ardia CLI screenshots at `1440×900` (light mode and dark mode) and `390×844` (mobile) across the homepage and `/privacy`, verifying hero category switching, theme toggle persistence, bank logo legibility in dark mode, zero horizontal overflow, and visual fidelity to the Card Maven–inspired green design system.
