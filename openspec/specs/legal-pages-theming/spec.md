# legal-pages-theming Specification

## Purpose

Ensures Rewardive's existing legal pages (`/privacy`, `/terms`, and `/copyright`) visually inherit the redesigned editorial typography, lighter frosted header, deep midnight footer, and light/dark theme contrast without changing any legal copy.

## Requirements

### Requirement: Legal pages inherit redesigned shell and tokens
The `/privacy`, `/terms`, and `/copyright` routes SHALL render using the shared frosted `Navbar`, deep midnight/pine-ink `Footer`, editorial heading/body typography, and semantic surface/text/border tokens within a readable narrow column (`max-w-[760px]`).

#### Scenario: Legal page displays correctly in light mode
- **WHEN** a visitor navigates to `/privacy`, `/terms`, or `/copyright` in light mode
- **THEN** the page shows the frosted white sticky header, crisp white reading surface with dark readable body text, accent-tinted contact callout boxes, and the deep pine-ink footer

#### Scenario: Legal page displays correctly in dark mode
- **WHEN** a visitor views `/privacy`, `/terms`, or `/copyright` with dark mode enabled
- **THEN** the page switches to the cool obsidian canvas (`#0b0f14`) with high-contrast light text, updated slate callout surface colors, and legible links

### Requirement: Legal copy and navigation integrity
Redesigning `/privacy`, `/terms`, and `/copyright` SHALL preserve all existing legal clauses, contact email addresses (`legal@rewardive.app`), effective/last-updated dates, and working navbar links back to homepage sections (`/#features`, `/#how-it-works`, `/#faq`, `/#download`).

#### Scenario: Clicking navbar anchor from a legal page navigates home
- **WHEN** a visitor on `/privacy` clicks `Features` in the navbar
- **THEN** the browser navigates to `/#features` on the homepage rather than staying on `/privacy#features`
