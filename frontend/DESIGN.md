
---
name: "VerdaAgo Sustainable Agriculture"
description: "Warm organic editorial design system for VerdaAgo, pairing deep forest greens, olive earth tones, and luminous lime-yellow accents with clean geometric typography."
---

## Overview

VerdaAgo embodies modern sustainable agriculture: grounded, trustworthy, and technologically forward. The visual language balances warm off-white editorial breathing room (`#f8f8f5`) with rich agricultural greens (`#7b8468` olive and `#1b3318` deep forest), punctuated by high-contrast lime-yellow (`#e6e18b`) calls to action and oversized display headlines. Photography is full-bleed and sun-drenched, framed by generous rounded corners and pill-shaped navigation and action controls.

## Colors

The palette preserves VerdaAgo's exact brand colors while pairing every surface with high-contrast text roles that meet WCAG AA.

- **Accent (`accent`):** `#e6e18b` — Warm lime-yellow used for primary pill buttons, hero display headlines, icon badges, and highlights, paired with `#1a2418` (`on-accent`) text.
- **Olive Surface (`olive-surface`):** `#7b8468` — Earthy olive green used for full-width feature and case study sections, paired with `#ffffff` (`on-olive-surface`) text.
- **Forest Deep (`forest-deep`) & Forest Night (`forest-night`):** `#1b3318` and `#1b2216` — Deep forest greens used for hero overlays, dark split sections, and the footer, paired with `#ffffff` (`on-forest`) text.
- **Page Surface (`surface`):** `#f8f8f5` — Warm off-white page ground, paired with `#1a2418` (`on-surface`), `#3a4a38` (`on-surface-muted`), and `#5a6858` (`on-surface-subtle`).
- **Pill Neutral (`pill-neutral`):** `#efefe9` — Soft warm neutral used for the navbar pill container and subtle surface pills.

```yaml
colors:
  surface: "#f8f8f5"
  on-surface: "#1a2418"
  on-surface-muted: "#3a4a38"
  on-surface-subtle: "#5a6858"
  surface-white: "#ffffff"
  pill-neutral: "#efefe9"
  on-pill-neutral: "#1a2418"
  primary: "#1b3318"
  on-primary: "#ffffff"
  accent: "#e6e18b"
  on-accent: "#1a2418"
  olive-surface: "#7b8468"
  on-olive-surface: "#181818"
  forest-deep: "#1b3318"
  forest-night: "#1b2216"
  on-forest: "#ffffff"
  outline: "#d6d6cd"
  outline-dark: "#3a4a38"
  chat-pink: "#ec4899"
  on-chat-pink: "#222222"
```

## Typography

VerdaAgo uses **Plus Jakarta Sans** across both display headlines and body copy for a crisp, geometric, approachable feel, with **Red Hat Mono** for technical labels and tabular metrics.

Icons: Lucide

```yaml
typography:
  display-brand:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 120px
    fontWeight: 600
    lineHeight: 112px
    letterSpacing: -3px
  display-brand-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.75px
  display-xl:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 84px
    fontWeight: 500
    lineHeight: 86px
    letterSpacing: -2px
  display-xl-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: -0.75px
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 64px
    fontWeight: 500
    lineHeight: 68px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 44px
    fontWeight: 500
    lineHeight: 50px
    letterSpacing: -0.75px
  headline-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.5px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.25px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.6px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

The landing page uses a full-bleed section rhythm alternating between light warm off-white (`#f8f8f5`), olive green (`#7b8468`), and deep forest imagery, with inner content constrained to a `1280px` max-width container and generous vertical section padding.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-y: 80px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on tonal contrast between sections, full-bleed photography with directional dark gradient scrims (`from-forest-night/90 via-forest-deep/40 to-transparent`), and subtle frosted-glass overlays (`backdrop-blur-md`) on hero feature badges and the footer contact card.

## Shapes

Generous, organic radii define the system: `rounded-2xl` (`16px`) for photography cards and glass containers, `rounded-xl` (`12px`) for icon boxes and inputs, and `rounded-full` (`9999px`) for navigation pills, section eyebrows, and action buttons.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and natural: image cards zoom smoothly (`scale-105`) on hover, and pill buttons shift surface tone over `200ms`.

```yaml
motion:
  state-change:
    duration: 200ms
    delay: 0ms
    timingFunction: ease-out
  image-zoom:
    duration: 500ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Copy is grounded, clear, and farmer-first: concise action labels (`Read More`, `View All Cases`, `Get In Touch`), uppercase eyebrow tags (`ABOUT COMPANY`, `FARM SOLUTIONS`, `AGRICULTURAL SUPPORT`, `LATEST NEWS`), and concrete agricultural metrics (`20K` hectares).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
