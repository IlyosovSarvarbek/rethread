---
name: "RE:THREAD — Editorial Upcycling Studio"
description: "Warm tactile editorial fashion design system combining reclaimed-fabric color accents, expressive grotesk and serif typography, and structured Swiss-grid craftsmanship."
---

## Overview

RE:THREAD is a creative clothing upcycling studio that transforms forgotten garments and reclaimed textiles into personalized, wearable fashion ("Give old things a new story."). The visual language bridges Awwwards-level editorial storytelling with an approachable, affordable e-commerce experience built for students, young adults, and creative communities.

The aesthetic pairs **warm natural canvas surfaces** with **expressive reclaimed-fabric accents**, **oversized contemporary grotesk headlines**, **italic editorial serif accents**, and **tactile stitched motifs**—thin dashed thread dividers, garment-tag monospace IDs, and sharp or minimally rounded corners. Sustainability is woven into the craft rather than presented as a corporate green cliché: fashion, individuality, and handmade character lead every screen.

## Colors

The palette anchors on warm, natural paper-and-linen neutrals (`warm-canvas` and `soft-off-white`) paired with deep `forest-green`, `charcoal`, and `denim-blue` for primary navigation, typography, and structural surfaces. Expressive reclaimed-fabric accents (`mustard`, `terracotta`, `olive`, `warm-brown`) are used selectively for patchwork highlights, transformation stages, and campaign callouts.

- **Primary (`forest-green`):** Deep studio green (`#263D31`) used for primary CTAs, Telegram order actions, and cinematic dark sections.
- **Secondary (`denim-blue`):** Reclaimed indigo (`#405B78`) used for denim transformation highlights and secondary actions.
- **Tertiary (`terracotta`):** Warm clay red (`#AD4F3E`) used for editorial callouts and campaign highlights.
- **Warm Neutrals:** `warm-canvas` (`#F5F1E8`) as the primary page ground, `soft-off-white` (`#FAF9F5`) for elevated cards and product frames, and `charcoal` (`#20201E`) for high-contrast ink.

```yaml
colors:
  warm-canvas: "#F5F1E8"
  soft-off-white: "#FAF9F5"
  forest-green: "#263D31"
  on-forest-green: "#FAF9F5"
  charcoal: "#20201E"
  on-charcoal: "#F5F1E8"
  denim-blue: "#405B78"
  on-denim-blue: "#FFFFFF"
  mustard: "#D9AB43"
  on-mustard: "#261A00"
  terracotta: "#AD4F3E"
  on-terracotta: "#FFFFFF"
  olive: "#78865B"
  on-olive: "#121B01"
  warm-brown: "#8B6C50"
  on-warm-brown: "#FFFFFF"
  primary: "#263D31"
  on-primary: "#FAF9F5"
  secondary: "#405B78"
  on-secondary: "#FFFFFF"
  tertiary: "#AD4F3E"
  on-tertiary: "#FFFFFF"
  surface: "#F5F1E8"
  surface-container-low: "#FAF9F5"
  surface-container: "#EBE5D8"
  surface-container-high: "#E2DACB"
  on-surface: "#20201E"
  on-surface-variant: "#484740"
  outline: "#797770"
  outline-variant: "#CAC6BE"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

## Typography

A four-voice typographic system creates dramatic editorial hierarchy while keeping product pages crisp and readable:
- **Space Grotesk** (`display-*`, `headline-*`) for bold, oversized contemporary sans-serif headlines.
- **Cormorant Garamond** (`editorial-*`) for expressive italic serif accents on selected words and campaign quotes.
- **Manrope** (`title-*`, `body-*`, `label-*`) for clean, approachable interface copy and navigation.
- **Space Mono** (`mono-*`) for product IDs (`RT-006`), collection labels (`COLLECTION 001`), and section numbers (`01 /`).

```yaml
typography:
  display-xl:
    fontFamily: "Space Grotesk"
    fontSize: 72px
    fontWeight: 700
    lineHeight: 76px
    letterSpacing: -1.5px
  display-xl-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 60px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Space Grotesk"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.75px
  display-md-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Space Grotesk"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  editorial-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.25px
  editorial-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: 0px
  editorial-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Manrope"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Manrope"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Manrope"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Manrope"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Manrope"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Manrope"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.25px
  label-md:
    fontFamily: "Manrope"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.5px
  mono-md:
    fontFamily: "Space Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.75px
  mono-sm:
    fontFamily: "Space Mono"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 1px
```

## Layout & Spacing

Desktop uses a 12-column Swiss editorial grid (max-width 1440px) with 24px gutters and 48px outer margins; mobile (`390px`) uses a 4-column fluid grid with 16px gutters and 20px outer margins. Generous vertical section rhythm separates editorial chapters without crowded cards.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Flat editorial hierarchy relies on **tonal surface shifts** (`warm-canvas` to `soft-off-white` to `surface-container`), **1px hairline borders** (`outline-variant`), and **subtle dashed stitched dividers** rather than drop shadows. Heavy shadows, glassmorphism, and blur effects are strictly avoided.

## Shapes

Sharp, tailored architectural corners inspired by cut fabric swatches and garment labels. Most containers, buttons, and image frames use square (`0px`) or minimal (`2px`–`4px`) corners; pill shapes are reserved only for small status/filter chips when needed.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 8px
  full: 9999px
```

## Motion & Micro-interaction

Motion reinforces the story of transformation—threads drawing across seams, garments assembling from parts, and editorial panels sliding smoothly. Interactive feedback is crisp (`120ms`), while scroll-driven reveals decelerate smoothly (`450ms`). All animations respect `prefers-reduced-motion` and animate only `transform` and `opacity`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  editorial-reveal:
    duration: 450ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, creative, inclusive, and direct—never preachy or corporate. Celebrate personal style and affordability.
- **Capitalisation:** All-caps for oversized editorial display headlines (`OLD THREADS. NEW STORIES.`); sentence case for body copy, product descriptions, and UI controls.
- **Terminology:** Use "upcycled", "reclaimed", "second life", "transformation", and "workshop". Never use "eco-warrior", "green", or unverified environmental metrics.
- **Action labels:** Direct verb phrases with `↗` for external/journey links (`Order via Telegram ↗`, `Explore the collection ↗`, `Start a transformation ↗`).
- **Disclaimers:** Clearly note illustrative pricing and demonstration content ("RE:THREAD is a student business concept. Products, prices and availability are illustrative.").

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

## Do's and Don'ts

- **Do** pair `warm-canvas` (`#F5F1E8`) and `soft-off-white` (`#FAF9F5`) with `charcoal` (`#20201E`) and `forest-green` (`#263D31`) for crisp readability.
- **Do** use `Space Mono` for garment IDs (`RT-006`), collection tags, and numbered section markers (`01 /`).
- **Do** keep before, process, and after transformation photographs as separate visual frames.
- **Don't** include shopping cart icons, add-to-cart buttons, checkout flows, or user login/account chrome—all orders and inquiries route through Telegram.
- **Don't** use heavy drop shadows, glassmorphism (`backdrop-blur`), neon gradients, or generic green leaf icons.
