---
name: Colosso
description: Slate/dark warm interface, terracota red accent, and data green details. High-contrast typography, technical geometric grid, and terminal card aesthetics.

colors:
  bg: "#0D0F12"
  surface: "#15181D"
  ink: "#F5F4F0"
  muted: "#9AA1AC"
  accent: "#FF4B36"
  data: "#43D9A3"
  line: "rgba(245,244,240,0.10)"
  brick-dim: "rgba(255,75,54,0.45)"
  brick-fog: "rgba(255,75,54,0.08)"
  line-mid: "rgba(245,244,240,0.16)"

typography:
  display:
    fontFamily: "'Space Grotesk', sans-serif"
    fontWeight: 700
  body:
    fontFamily: "'Inter', sans-serif"
    fontWeight: 400
  mono:
    fontFamily: "'IBM Plex Mono', monospace"
    fontWeight: 500

rounded:
  none: "0"
  xs: "2px"

spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "48px"

components:
  button-primary:
    backgroundColor: "var(--accent)"
    textColor: "var(--ink)"
    typography: "display"
    rounded: "none"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "var(--muted)"
    borderColor: "var(--line-mid)"
    rounded: "none"
  card:
    backgroundColor: "var(--surface)"
    textColor: "var(--ink)"
    borderColor: "var(--line)"
    rounded: "none"
---

# Design System: Colosso

## 1. Overview: Colosso

**Creative North Star: "Colosso"**

Colosso is a structured, dark warm-slate design system tailored for engineering and data architecture. It features a technical editorial layout using high-contrast display typography, sharp corners, and thin grid lines. Its signature accents are terracota red (for actions, badges, highlight lines) and data green (for successful terminal outputs or numeric highlights).

## 2. Visual Rules & Tokens

### Palette
- **Bg Deep**: `#0D0F12` (Page ground, deep black/slate)
- **Surface**: `#15181D` (Card and panel backgrounds)
- **Ink**: `#F5F4F0` (Primary readable text, warm cream/white)
- **Muted**: `#9AA1AC` (Secondary text, captions)
- **Accent (Terracota)**: `#FF4B36` (Primary action accent)
- **Data (Green)**: `#43D9A3` (Code, technical details, success state)
- **Line**: `rgba(245,244,240,0.10)` (Thin dividers)

### Typography
- **Display**: `Space Grotesk` (Bold, tight line-height, uppercase labels)
- **Body**: `Inter` (Clean, highly readable, standard paragraphs)
- **Mono**: `IBM Plex Mono` (Technical details, stats, code blocks)

### Layout & Spacing
- Thin horizontal (`.h-rule`) and vertical (`.v-rule`) lines are used as structural anchors instead of shadows or box offsets.
- Keep grid components aligned and use responsive columns.
- Components use sharp corners (no border-radius) to feel intentional, structured, and solid.
