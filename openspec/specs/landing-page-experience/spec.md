# landing-page-experience Specification

## Purpose

Defines the observable layout, interactions, and responsive behavior of the redesigned Rewardive homepage, bringing Card Maven's bold editorial band rhythm, interactive hero category selector with real card artwork, color-blocked feature tiles, and deep midnight footer to Rewardive.

## Requirements

### Requirement: Light frosted navigation header
The homepage and subpages SHALL display a sticky header on a lighter frosted surface (translucent white in light mode, elevated slate `#16202a/95` in dark mode) with the Rewardive logo and wordmark, desktop navigation links (`Features`, `How It Works`, `FAQ`), the compact light/dark theme toggle, a high-contrast primary `Download App` CTA, and an accessible mobile menu drawer on viewports narrower than `md`.

#### Scenario: Desktop header navigation remains legible in both themes
- **WHEN** a visitor views the site at `1440px` width in either light or dark mode
- **THEN** the header renders with crisp contrasting text, the pill theme toggle, and a `Download App` button (forest green in light mode, electric lime in dark mode) linking to `/#download`

#### Scenario: Mobile menu opens and closes cleanly
- **WHEN** a visitor taps the menu toggle button on a `390px` viewport
- **THEN** a mobile navigation panel opens with links to `Features`, `How It Works`, `FAQ`, and `Download App`, and selecting any link closes the drawer

### Requirement: Interactive hero spend-category picker
The homepage hero SHALL render as a full-bleed forest/emerald two-column band with a bold headline, selectable spend-category chips, a fanned 3-card real-artwork stack matched 1-to-1 to the active category's picks, pick counter (`1 / 3`), reward rate, note, `Show next pick` control, clickable back cards, and Google Play/App Store download badges.

#### Scenario: Selecting a spend category updates the preview panel
- **WHEN** the user activates the `Groceries` chip or switches to `Travel`
- **THEN** the active chip displays an electric-lime underline and `aria-pressed="true"`, and the right-hand preview panel updates its card title, best-for line, reward rate, fee/savings note, and stacked card artwork

#### Scenario: Cycling through all cards in the stack
- **WHEN** the user clicks `Show next pick` or taps a fanned back card
- **THEN** the preview panel advances cleanly through all 3 cards in the active category's stack, updates the counter (`1 / 3` → `2 / 3` → `3 / 3`), and wraps back to the first pick

#### Scenario: Mobile hero stacks vertically without overflow
- **WHEN** a visitor views the hero on a `390px` viewport
- **THEN** the headline, category chips, card stack, preview details, and store download badges stack vertically with zero horizontal scrolling

### Requirement: Editorial stats and real-world use-case comparison
The homepage SHALL display a concise tabular stats strip (`500+` Spending Categories, `10K+` Active Deals, `50+` Banks Tracked, `100%` Free & No Ads) and an editorial real-example comparison section highlighting the DMart grocery checkout scenario (`10%` cashback / `~₹250` saved vs `1%` / `~₹25` saved) styled with large high-contrast figures and horizontal ledger rules.

#### Scenario: DMart comparison contrasts winning and baseline cards
- **WHEN** a visitor scrolls to the real-example section
- **THEN** the winning pick (`HSBC Live+`, `10%`, `~₹250 saved`) is visually prioritized with brand green/lime emphasis against the baseline (`Amazon Pay ICICI`, `1%`, `~₹25 saved`) in clean horizontal editorial rows

### Requirement: Flush color-blocked editorial features grid
The homepage SHALL present six Rewardive capabilities in a seamless edge-to-edge color-blocked grid (`lime`, `deep midnight/pine`, `coral`, `soft tint`, `gold`, `forest green`) with zero outer border-radius seams, crisp headline/description typography, inline SVG/CSS motifs, and real card thumbnails inside `Compare Rewards`.

#### Scenario: Feature grid adapts responsively across breakpoints
- **WHEN** a visitor views the `#features` section on desktop (`1440px`), tablet (`768px`), and mobile (`390px`)
- **THEN** the 6 color-blocked tiles arrange cleanly in a `3×2` grid on desktop, `2×3` on tablet, and single-column stack on mobile with legible ink contrast on every block

### Requirement: Editorial How It Works split section
The `#how-it-works` section SHALL present the 4-step workflow (`Scan QR Code`, `Get MCC Code`, `Discover Offers`, `Maximize Rewards`) alongside a flat editorial document-style visual featuring lime marker-highlighted key lines representing Rewardive's core value promises.

#### Scenario: Four-step workflow reads clearly in both themes
- **WHEN** a visitor scrolls to `#how-it-works` in light or dark mode
- **THEN** the highlighted document card and numbered 4-step sequence render with crisp contrast and preserve anchor navigation from `#how-it-works`

### Requirement: Theme-safe supported banks and networks showcase
The supported banks section SHALL display card networks (`Visa`, `Mastercard`, `RuPay`, `American Express`) and major Indian bank logos inside consistent high-contrast logo tiles (`bg-white` light / `#e8edf2` dark with `dark:mix-blend-multiply`) so dark-ink bank marks remain fully legible when dark mode is enabled.

#### Scenario: Bank logos stay legible in dark mode
- **WHEN** a visitor enables dark mode and scrolls to the supported banks section
- **THEN** every bank and network logo sits on a softened light neutral tile backing with visible separation from the dark page canvas

### Requirement: Accessible FAQ section
The `#faq` section SHALL preserve all existing Rewardive FAQ questions and answers in a clean Card Maven–inspired editorial layout with crisp typography, clear spacing, and full keyboard accessibility.

#### Scenario: Keyboard user navigates FAQ items
- **WHEN** a visitor tabs through the `#faq` section and activates a question button
- **THEN** focus indicators are clearly visible and answers remain readable with `>= 4.5:1` contrast in both light and dark modes

### Requirement: Full-bleed lime closing CTA band and deep midnight footer
The homepage SHALL close with a full-bleed electric-lime `#download` band (`#c8f169` light / `#c4f05c` dark) with dark ink, preserving both Google Play and App Store links and `rewardive@gmail.com`, followed by a deep midnight/pine-ink multi-column footer (`#081710` light / `#06090e` dark) containing the brand description, Product/Legal/Contact links, social links, copyright notice, and independent-platform disclaimer.

#### Scenario: Store download links preserve exact production destinations
- **WHEN** a visitor inspects or clicks the Google Play and App Store CTAs in the hero or `#download` band
- **THEN** Google Play links to `https://play.google.com/store/apps/details?id=app.rewardive` and App Store links to `https://apps.apple.com/in/app/rewardive/id6756065738`
