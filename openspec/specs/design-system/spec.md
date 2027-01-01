# design-system Specification

## Purpose

Defines the shared visual tokens, typography scale, surface hierarchy, and light/dark theme switching behavior so all Rewardive pages share a cohesive bold editorial fintech identity adapted to Rewardive's forest-green and electric-lime palette with cool obsidian dark-mode neutrals.

## Requirements

### Requirement: Semantic color tokens adapt Card Maven's palette to Rewardive green
The site SHALL define CSS custom properties for brand, highlight, surface, text, border, and editorial tile color roles in both light and dark modes, using forest/emerald green (`#14532d` light / `#15603a` dark) as the primary band, electric lime (`#c8f169` light / `#c4f05c` dark) as the highlight accent, and deep midnight/pine-ink (`#081710` light / `#06090e` dark) as the footer and dark surface color.

#### Scenario: Light mode default palette renders brand tokens
- **WHEN** the site loads in light mode
- **THEN** the primary brand band resolves to forest green (`#14532d`), the page background resolves to crisp white (`#ffffff`), primary text resolves to deep slate ink (`#0c1610`), and highlight accents resolve to electric lime (`#c8f169`) with dark pine ink (`#0f2414`)

#### Scenario: Dark mode palette maintains contrast and brand identity
- **WHEN** the user activates dark mode
- **THEN** the page background switches to cool obsidian (`#0b0f14`), body text switches to crisp light ink (`#f4f7fa`), the hero band renders in rich emerald (`#15603a`), and the footer shifts to deep midnight ink (`#06090e`)

### Requirement: Editorial typography scale and font hierarchy
The site SHALL load `Google Sans Flex` (with `Plus Jakarta Sans` and system sans fallbacks) for display headings and body text, and `JetBrains Mono` (with system monospace fallbacks) for tabular numeric values and MCC/code identifiers, applying tight negative tracking on display headings and `tabular-nums` on financial figures.

#### Scenario: Display headings use tight editorial scale
- **WHEN** a visitor views the homepage on desktop (`1440px`) and mobile (`390px`)
- **THEN** the hero `h1` renders with bold weight (`700`), tight line height (`~0.98–1.05`), and negative letter spacing, scaling cleanly from mobile (`~40–44px`) to desktop (`~64–76px`) without horizontal overflow

#### Scenario: Numeric metrics align with tabular figures
- **WHEN** reward percentages, savings amounts, or statistics are rendered in the hero preview, stats strip, or use-case comparison
- **THEN** figures render with `tabular-nums` styling for crisp visual alignment

### Requirement: Persistent light/dark theme toggle
The header SHALL expose a compact pill-style theme toggle switch with sun/moon indicators that switches between light and dark themes, updates `aria-checked` state accurately, persists the user's choice across page reloads, and avoids hydration mismatches.

#### Scenario: User toggles from light mode to dark mode
- **WHEN** the user clicks the theme toggle switch in the header while in light mode
- **THEN** the document switches immediately to the dark theme, `aria-checked` updates to reflect the active dark mode, and the visual thumb slides to the moon side

#### Scenario: Theme preference persists across reload
- **WHEN** the user reloads the page or navigates to `/privacy`, `/terms`, or `/copyright` after selecting dark mode
- **THEN** the selected theme remains active without flashing the opposite theme

### Requirement: Accessible contrast and reduced motion support
All foreground-to-background combinations across light mode, dark mode, the forest-green hero band, the electric-lime highlight band, and every color-blocked feature tile SHALL meet WCAG AA contrast (`>= 4.5:1` for normal text, `>= 3:1` for large text), and animations/transitions SHALL respect `prefers-reduced-motion: reduce`.

#### Scenario: Reduced motion disables non-essential animation
- **WHEN** the user's device enables `prefers-reduced-motion: reduce`
- **THEN** theme switch slides, hover lifts, and card stack transitions reduce or disable motion while remaining fully functional
