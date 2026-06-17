---
version: alpha
name: Shadcn Mist
description: A quiet, rounded, app-first design system based on shadcn/ui radix-maia, Tailwind CSS v4, Noto Sans, Geist Mono, and a cool mist OKLCH palette.
colors:
  primary: "#007595"
  primary-foreground: "#ECFEFF"
  secondary: "#F4F4F5"
  secondary-foreground: "#18181B"
  background: "#FFFFFF"
  foreground: "#090B0C"
  card: "#FFFFFF"
  card-foreground: "#090B0C"
  popover: "#FFFFFF"
  popover-foreground: "#090B0C"
  muted: "#F1F3F3"
  muted-foreground: "#67787C"
  accent: "#F1F3F3"
  accent-foreground: "#161B1D"
  destructive: "#E7000B"
  border: "#E3E7E8"
  input: "#E3E7E8"
  ring: "#9CA8AB"
  chart-1: "#D0D6D8"
  chart-2: "#67787C"
  chart-3: "#4B585B"
  chart-4: "#394447"
  chart-5: "#22292B"
  sidebar: "#F9FBFB"
  sidebar-foreground: "#090B0C"
  sidebar-primary: "#0092B8"
  sidebar-primary-foreground: "#ECFEFF"
  sidebar-accent: "#F1F3F3"
  sidebar-accent-foreground: "#161B1D"
  sidebar-border: "#E3E7E8"
  sidebar-ring: "#9CA8AB"
  dark-background: "#090B0C"
  dark-foreground: "#F9FBFB"
  dark-card: "#161B1D"
  dark-card-foreground: "#F9FBFB"
  dark-popover: "#161B1D"
  dark-popover-foreground: "#F9FBFB"
  dark-primary: "#005F78"
  dark-primary-foreground: "#ECFEFF"
  dark-secondary: "#27272A"
  dark-secondary-foreground: "#FAFAFA"
  dark-muted: "#22292B"
  dark-muted-foreground: "#9CA8AB"
  dark-accent: "#22292B"
  dark-accent-foreground: "#F9FBFB"
  dark-destructive: "#FF6467"
  dark-ring: "#67787C"
  dark-sidebar: "#161B1D"
  dark-sidebar-foreground: "#F9FBFB"
  dark-sidebar-primary: "#00B8DB"
  dark-sidebar-primary-foreground: "#053345"
typography:
  display:
    fontFamily: Noto Sans
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: 0px
  heading-lg:
    fontFamily: Noto Sans
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0px
  heading-md:
    fontFamily: Noto Sans
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0px
  body-md:
    fontFamily: Noto Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0px
  body-sm:
    fontFamily: Noto Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  label-md:
    fontFamily: Noto Sans
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: 0px
  label-sm:
    fontFamily: Noto Sans
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0px
  mono-caption:
    fontFamily: Geist Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0px
rounded:
  sm: 8px
  md: 11px
  lg: 14px
  xl: 20px
  2xl: 25px
  4xl: 36px
  full: 9999px
spacing:
  0: 0px
  1: 4px
  1-5: 6px
  2: 8px
  2-5: 10px
  3: 12px
  4: 16px
  5: 20px
  6: 24px
  8: 32px
  9: 36px
  10: 40px
  12: 48px
  16: 64px
  sidebar-width: 256px
  sidebar-width-mobile: 288px
  sidebar-width-icon: 48px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.label-md}"
    rounded: "{rounded.4xl}"
    height: "{spacing.9}"
    padding: "{spacing.3}"
  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.secondary-foreground}"
    typography: "{typography.label-md}"
    rounded: "{rounded.4xl}"
    height: "{spacing.9}"
    padding: "{spacing.3}"
  button-outline:
    backgroundColor: "{colors.input}"
    textColor: "{colors.foreground}"
    typography: "{typography.label-md}"
    rounded: "{rounded.4xl}"
    height: "{spacing.9}"
    padding: "{spacing.3}"
  button-destructive:
    backgroundColor: "{colors.card}"
    textColor: "{colors.destructive}"
    typography: "{typography.label-md}"
    rounded: "{rounded.4xl}"
    height: "{spacing.9}"
    padding: "{spacing.3}"
  input:
    backgroundColor: "{colors.input}"
    textColor: "{colors.foreground}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.4xl}"
    height: "{spacing.9}"
    padding: "{spacing.3}"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.card-foreground}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.2xl}"
    padding: "{spacing.6}"
  badge:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.4xl}"
    height: "{spacing.5}"
    padding: "{spacing.2}"
  tabs-list:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.foreground}"
    typography: "{typography.label-md}"
    rounded: "{rounded.4xl}"
    height: "{spacing.9}"
    padding: 3px
  popover:
    backgroundColor: "{colors.popover}"
    textColor: "{colors.popover-foreground}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.xl}"
    padding: "{spacing.4}"
  sidebar:
    backgroundColor: "{colors.sidebar}"
    textColor: "{colors.sidebar-foreground}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    width: "{spacing.sidebar-width}"
---

# Shadcn Mist Design System

## Overview

This project uses a shadcn/ui design system configured with the `radix-maia` style, Tailwind CSS v4, CSS variables, Lucide icons, and the `mist` base color family. The product personality should feel calm, modern, highly legible, and application-first. It is not a marketing-heavy brand system; it is a practical interface kit for dashboards, tools, settings screens, forms, tables, sidebars, and component-rich workflows.

The visual voice is cool, quiet, and rounded. Surfaces are mostly white or near-white in light mode, with a deep ink foreground and a restrained cyan-blue primary action color. Dark mode mirrors the same semantic structure with near-black backgrounds, dark slate surfaces, and brighter cyan accents. The interface should feel composed rather than decorative.

Use existing components from `components/ui` first. They already encode the system's shape, spacing, interaction, focus, disabled, destructive, and responsive behavior.

## Colors

The palette is a cool mist system built from OKLCH tokens in `app/globals.css`. The hex values above are sRGB conversions for DESIGN.md consumers; the source of truth in implementation remains the CSS variables.

- **Primary (#007595):** The main action color. Use it for primary buttons, selected states, active calendar days, links, and high-value action emphasis.
- **Foreground (#090B0C):** The default text color. It should carry headings, dense UI labels, and body copy.
- **Muted (#F1F3F3) and Muted Foreground (#67787C):** The workhorse pair for subdued panels, descriptions, metadata, empty states, placeholders, disabled-adjacent text, and subtle tab or menu backgrounds.
- **Border/Input (#E3E7E8):** Use for low-contrast structure. Borders should define layout without making screens feel boxed-in.
- **Destructive (#E7000B):** Reserved for destructive actions, validation errors, and irreversible decisions. In components it often appears as tinted backgrounds plus red text rather than a full solid danger block.
- **Sidebar (#F9FBFB):** A faintly tinted surface for navigation regions. Sidebar active states use the sidebar accent and sidebar primary tokens, not generic card styling.
- **Charts:** The chart scale intentionally moves from pale mist to deep slate. It is sober and monochrome-leaning, suitable for operational dashboards.

Avoid adding unrelated brand colors unless the product domain demands it. If a new accent is needed, derive it from the cool cyan/slate family and define it as a semantic token before use.

## Typography

The primary font is **Noto Sans**, loaded through `next/font/google` and assigned to `--font-sans`. It should be used for interface text, headings, labels, controls, forms, and tables. **Geist Mono** is available as `--font-mono` and should be reserved for code-like helper text, keyboard hints, IDs, compact technical metadata, and developer-facing values.

Typography is intentionally restrained:

- Use medium weight for headings and control labels rather than heavy display weights.
- Keep letter spacing at `0`; this system relies on clean type rhythm instead of tracking.
- Use `text-sm` as the default component text size and `text-xs` for metadata, badges, keyboard hints, and dense sidebar details.
- Preserve generous line height for body content, as seen in the starter page's `leading-loose` treatment.
- Do not introduce oversized hero typography inside app surfaces. This system is meant for repeat-use tools, not editorial landing pages.

## Layout

Layout is Tailwind-first and built on simple flex/grid primitives. The default screen posture is full-height application UI (`min-h-svh`) with compact but breathable padding.

Use a 4px-based spacing scale:

- `4px` and `6px` for micro gaps, icon offsets, and compact internal control adjustments.
- `8px` to `12px` for common component gaps and inline rhythm.
- `16px` to `24px` for cards, popovers, form groups, and section padding.
- `32px` and above for page-level separation.

Sidebars are first-class layout surfaces. Desktop sidebar width is `16rem`, mobile drawer width is `18rem`, and collapsed icon rail width is `3rem`. Preserve these dimensions unless the information architecture clearly requires a different density.

Prefer direct app surfaces over decorative section wrappers. Cards should frame repeated items, grouped form sections, dashboard panels, and dialogs; page sections should not become nested cards.

## Elevation & Depth

Depth is mostly tonal and border-based. The system uses quiet backgrounds, low-contrast borders, rings, and small shadows rather than dramatic elevation.

Use:

- `ring-1 ring-foreground/10` for cards and subtle panels.
- `border-border` or `border-input` for controls and structural separators.
- `shadow-sm` only for floating sidebars, popovers, menus, sheets, and overlays that need separation from the page.
- `focus-visible:ring-[3px] focus-visible:ring-ring/50` for accessible focus states.

Avoid heavy box shadows, blurred decorative backgrounds, glowing effects, or high-depth material styling. State clarity should come from tokenized color, border, ring, and small motion.

## Shapes

The shape language is soft and pill-like for controls, with slightly tighter surfaces for cards and alerts.

- Buttons, badges, inputs, sliders, toggles, and tab lists use `rounded-4xl`.
- Cards use `rounded-2xl`.
- Menu items and tab triggers commonly use `rounded-xl`.
- Alerts and floating sidebar containers use `rounded-lg`.
- Avatars, switches, radio controls, and circular icon affordances use `rounded-full`.

This system should feel friendly but still precise. Keep cards and panels below the extreme pill radius used by controls so hierarchy remains clear.

## Components

The repo contains a broad shadcn/ui component set in `components/ui`. New UI should import from these files rather than recreating primitives.

**Buttons:** Use `Button` with `default`, `secondary`, `outline`, `ghost`, `destructive`, or `link`. Default buttons are cyan-blue pills with white-cyan text. Secondary and outline buttons are quiet neutral controls. Destructive buttons are intentionally tinted and text-forward.

**Inputs and forms:** Inputs are pill-shaped, 36px tall by default, with `bg-input/30`, `border-input`, muted placeholders, and a 3px focus ring. Labels should be medium weight and compact. Use `Field`, `InputGroup`, `Select`, `Textarea`, `Checkbox`, `RadioGroup`, and `Switch` components for form structure.

**Cards:** Cards use white surfaces, 24px internal spacing by default, `rounded-2xl`, and a very subtle foreground ring. Use the `sm` card size for denser tool panels. Card titles are `font-heading text-base font-medium`.

**Navigation and menus:** Dropdowns, context menus, menubars, command menus, navigation menus, and sidebars use muted/accent states rather than saturated color. Active or selected menu items should be obvious but quiet.

**Tabs:** Default tabs use a pill-shaped muted list with active triggers sitting on the background. The `line` variant uses a minimal underline indicator and should be preferred for dense data views.

**Dialogs, sheets, popovers, hover cards, and drawers:** Overlay surfaces should use popover/card tokens, modest rounding, subtle border/ring separation, and compact text. Do not make overlays visually louder than the page unless they are destructive confirmations.

**Tables and data display:** Tables should be clean and scan-friendly. Use muted row or header backgrounds sparingly, preserve readable text sizes, and rely on separators rather than card nesting.

**Charts:** Use the chart tokens in order. The palette is deliberately subdued; use labels, spacing, and hierarchy to explain data instead of adding bright ad hoc colors.

**Icons:** Use Lucide icons. Icon buttons should use the `icon`, `icon-sm`, `icon-xs`, or `icon-lg` button sizes rather than custom square controls.

## Do's and Don'ts

Do:

- Reuse `components/ui` and the semantic CSS variables from `app/globals.css`.
- Keep screens calm, compact, and useful.
- Use cyan-blue primary only where a user should take action or identify selection.
- Use muted surfaces for secondary navigation, grouped controls, empty states, and metadata.
- Preserve the 3px focus ring across interactive controls.
- Support dark mode through semantic tokens rather than hardcoded colors.
- Keep radii consistent: pills for controls, softer rectangles for content surfaces.

Don't:

- Do not introduce a separate color palette without first adding semantic tokens.
- Do not use large decorative gradients, blobs, glass effects, or heavy shadows.
- Do not build one-off controls when a shadcn component already exists.
- Do not put cards inside cards unless the inner card is a genuine repeated item or overlay.
- Do not use oversized marketing-page composition for normal app views.
- Do not reduce focus visibility or rely on color alone for critical states.
- Do not hardcode OKLCH values in components; use Tailwind semantic classes such as `bg-primary`, `text-muted-foreground`, `border-border`, and `ring-ring`.
