---
name: Campus Skill Matrix
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#464555'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#777587'
  outline-variant: '#c7c4d8'
  surface-tint: '#4d44e3'
  primary: '#3525cd'
  on-primary: '#ffffff'
  primary-container: '#4f46e5'
  on-primary-container: '#dad7ff'
  inverse-primary: '#c3c0ff'
  secondary: '#006a61'
  on-secondary: '#ffffff'
  secondary-container: '#86f2e4'
  on-secondary-container: '#006f66'
  tertiary: '#703a00'
  on-tertiary: '#ffffff'
  tertiary-container: '#934e00'
  on-tertiary-container: '#ffd2b1'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#0f0069'
  on-primary-fixed-variant: '#3323cc'
  secondary-fixed: '#89f5e7'
  secondary-fixed-dim: '#6bd8cb'
  on-secondary-fixed: '#00201d'
  on-secondary-fixed-variant: '#005049'
  tertiary-fixed: '#ffdcc3'
  tertiary-fixed-dim: '#ffb77d'
  on-tertiary-fixed: '#2f1500'
  on-tertiary-fixed-variant: '#6e3900'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '800'
    lineHeight: 48px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 30px
    fontWeight: '800'
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '700'
    lineHeight: 28px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  title-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 17px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-sm: 1rem
  margin: 2rem
  margin-sm: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system powers a peer-to-peer campus knowledge exchange, tailored specifically for collegiate communities. The aesthetic embodies modern academic agility: structured yet welcoming, highly legible, and free of collegiate cliches like varsity crests or archaic serif motifs. Instead, it projects the focused, optimistic clarity of a modern product workspace engineered for student growth.

The visual style blends **Corporate Modern** rigor with **Tactile Softness**: crisp 1px structural strokes, ultra-refined ambient shadows, and purposeful micro-surfaces. The emotional goal is immediate trust, peer safety, and frictionless matchmaking. It elevates practical craft—from digital audio production and organic chemistry tutoring to UI design and conversational Mandarin—into an organized, motivating economy of shared knowledge.

## Colors

The palette establishes an immediate functional polarity: academic authority and brand recognition anchored by deep indigo (`#4F46E5`), counterbalanced by organic, skill-growth teal (`#0D9488`). This polarity defines the platform's core mechanics:

- **Primary (Indigo - `#4F46E5`):** Reserved for system-level actions, primary account navigation, identity elements, and the dedicated "Skills I Want to Learn" signifiers.
- **Secondary (Teal - `#0D9488`):** Reserved for growth confirmations, live session tracking, active exchange statuses, and "Skills I Can Teach" declarations.
- **Tertiary (Amber - `#D97706`):** Dedicated to high-priority temporal states (pending match requests, expiring invitations, and credit verification).
- **Neutral (Slate - `#64748B` base):** Controls structural fidelity. Canvas background relies on `#F8FAFC`, card containers on pure `#FFFFFF`, and structural divider borders on `#E2E8F0`. Primary typography uses `#0F172A` to guarantee WCAG AAA contrast, supported by `#475569` for body copy and `#94A3B8` for supportive timestamps and meta-tags.

### Semantic Tints
- **Learning Intent Fill:** `#EEF2FF` with `#4338CA` text and `#C7D2FE` stroke.
- **Teaching Offer Fill:** `#F0FDFA` with `#0F766E` text and `#99F6E4` stroke.
- **Attention Fill:** `#FEF3C7` with `#92400E` text and `#FDE68A` stroke.

## Typography

The type system uses **Plus Jakarta Sans** across all roles. Its geometric foundations evoke technical precision, while its humanist apertures maintain a friendly, peer-oriented warmth. 

Headlines utilize negative tracking (`-0.01em` to `-0.02em`) to command focus without feeling aggressive. Labels and badges use uppercase or compact tracking (`+0.02em` to `+0.04em`) to ensure instant categorization on dense cards. Numerical metrics (exchange hours completed, student rating averages, response rates) inherit tabular numeric alignment via OpenType feature settings (`tnum`).

## Layout & Spacing

The system runs on an 8pt layout grid with a 4pt micro-grid for internal component alignment.

- **Desktop (1024px+):** 12-column responsive fluid grid with maximum container width of `1280px`. `gutter: 1.5rem` (24px) and page margins of `2rem` (32px).
- **Tablet (640px - 1023px):** 8-column layout with `gutter: 1.25rem` (20px) and page margins of `1.5rem` (24px). Dual-card listing feeds reflow seamlessly into 2-column or stacked 1-column views.
- **Mobile (&lt;640px):** 4-column layout with `gutter-sm: 1rem` (16px) and `margin-sm: 1rem` (16px). All horizontally placed multi-badge filters transform into horizontal-swipe scroll tracks with trailing edge fading.

Vertical rhythm relies on `space-md` (16px) for intra-card content grouping, and `space-xl` (40px) to separate dashboard modules, filter toolbars, and active match threads.

## Elevation & Depth

Visual depth avoids muddy, high-spread shadows. Instead, it pairs sharp 1px borders (`#E2E8F0`) with layered, atmospheric ambient shadows tinted by the midnight slate base (`#0F172A`).

- **Surface Floor (`canvas`):** Solid `#F8FAFC`. Zero elevation.
- **Level 1 (Resting Cards, Search Bars, Table Strips):** Solid `#FFFFFF`, bordered with `1px solid #E2E8F0`, underpinned by `0 1px 3px 0 rgba(15, 23, 42, 0.04), 0 1px 2px -1px rgba(15, 23, 42, 0.02)`.
- **Level 2 (Hovered Cards, Dropdown Menus, Context Popovers):** Solid `#FFFFFF`, bordered with `1px solid #CBD5E1`, underpinned by `0 10px 15px -3px rgba(15, 23, 42, 0.06), 0 4px 6px -4px rgba(15, 23, 42, 0.03)`. Elevates the card by `-2px` on the Y-axis.
- **Level 3 (Modals, Match Proposal Dialogs):** Solid `#FFFFFF`, underpinned by `0 20px 25px -5px rgba(15, 23, 42, 0.08), 0 8px 10px -6px rgba(15, 23, 42, 0.04)`. Screen scrim is `#0F172A` at 40% opacity with a `4px` background blur.

## Shapes

The design system operates on **Rounded (Level 2)** geometry:
- Standard UI containers (cards, dialogs, inputs) feature `0.5rem` (8px) to `0.75rem` (12px) radii.
- Primary visual modules like Student Skill Profile Cards and Marketplace Listing Cards use `1rem` (16px) for an approachable, tactile card feel.
- Interactive status indicators, tags, pill filters, and action avatars deliberately break with full pill borders (`9999px`) to create clear differentiation between actionable tags and content containers.

## Components

### Buttons
- **Primary:** Solid `#4F46E5` background, `#FFFFFF` text. Height: 42px (md), 36px (sm). Padding: 0 18px. Radius: 8px. Hover: `#4338CA` with subtle elevation. Active: `#3730A3`.
- **Secondary (Teach/Action):** Solid `#0D9488`, `#FFFFFF` text. Hover: `#0F766E`. Used for proposing skill swaps and teaching confirmations.
- **Tertiary / Ghost:** Border: `1px solid #E2E8F0`, background: `#FFFFFF`, text: `#475569`. Hover: background `#F1F5F9`, text `#0F172A`.

### Reciprocal Exchange Badges
- **"Wants to Learn" Badge:** Background `#EEF2FF`, text `#4338CA`, border `1px solid #C7D2FE`. Prefixed with a downward/inward trajectory dot or icon.
- **"Can Teach" Badge:** Background `#F0FDFA`, text `#0F766E`, border `1px solid #99F6E4`. Prefixed with a forward/spark icon.
- **Form Factor:** Pill shape (`9999px`), `label-sm` typography, padding: 3px 10px.

### Student Profile & Skill Cards
- **Structure:** `#FFFFFF` background, 16px radius, `1px solid #E2E8F0`, Level 1 resting elevation.
- **Card Header:** Student avatar (44px circle with university verification check badge), student name, major, campus year (`body-sm`, `#64748B`).
- **Body Grid:** Two explicit split partitions:
  - Left/Top: *Offering* tags (Teal tint).
  - Right/Bottom: *Seeking* tags (Indigo tint).
- **Footer:** Average rating with star icon, completed swaps count, and a direct "Propose Swap" primary button.

### Form Inputs & Search Filters
- **Input Fields:** Height: 44px. Background: `#FFFFFF`. Border: `1px solid #CBD5E1`. Radius: 8px. Text: `#0F172A`. Placeholder: `#94A3B8`. Focus: `border-color: #4F46E5`, outline: `2px solid #C7D2FE`.
- **Filter Chips:** Height: 32px. Inactive: Background `#F1F5F9`, text `#475569`, border `1px solid transparent`. Active: Background `#EEF2FF`, text `#4338CA`, border `1px solid #4F46E5`.

### Status Indicators
- **Pending:** `#FEF3C7` background, `#B45309` text, amber pulse dot.
- **Accepted / In Progress:** `#CCFBF1` background, `#0F766E` text.
- **Completed:** `#F1F5F9` background, `#334155` text, subtle checkmark.