---
name: Synthetic Intelligence Portfolio
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#bcc9cd'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#869397'
  outline-variant: '#3d494c'
  surface-tint: '#4cd7f6'
  primary: '#4cd7f6'
  on-primary: '#003640'
  primary-container: '#06b6d4'
  on-primary-container: '#00424f'
  inverse-primary: '#00687a'
  secondary: '#c0c1ff'
  on-secondary: '#1000a9'
  secondary-container: '#3131c0'
  on-secondary-container: '#b0b2ff'
  tertiary: '#d0bcff'
  on-tertiary: '#3c0091'
  tertiary-container: '#b395ff'
  on-tertiary-container: '#4900ae'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#acedff'
  primary-fixed-dim: '#4cd7f6'
  on-primary-fixed: '#001f26'
  on-primary-fixed-variant: '#004e5c'
  secondary-fixed: '#e1e0ff'
  secondary-fixed-dim: '#c0c1ff'
  on-secondary-fixed: '#07006c'
  on-secondary-fixed-variant: '#2f2ebe'
  tertiary-fixed: '#e9ddff'
  tertiary-fixed-dim: '#d0bcff'
  on-tertiary-fixed: '#23005c'
  on-tertiary-fixed-variant: '#5516be'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
typography:
  display-lg:
    fontFamily: Sora
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.05em
  code-block:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
---

## Brand & Style

This design system is engineered for a high-tech AI and Data Engineering portfolio. The brand personality is professional, precise, and forward-thinking, evoking an atmosphere of advanced computation and deep-space exploration. 

The aesthetic leverages **Glassmorphism** and **Modern Corporate** influences to create a "command center" feel. It prioritizes data density and clarity while maintaining a premium, high-fidelity look. Key visual drivers include translucent surfaces, subtle background blurs, and precise, thin borders that simulate hardware interfaces or futuristic HUDs. The emotional response should be one of trust in technical competence and excitement for the future of intelligence.

## Colors

The palette is strictly dark-mode, utilizing a "Deep Space" foundation to ensure neon accents possess maximum vibrance.

- **Primary (Neon Cyan):** Used for primary actions, success states, and key data visualization points. It represents the "active" energy of the system.
- **Secondary (Electric Indigo):** Used for secondary actions, interactive states, and decorative gradients. It provides a bridge between the deep backgrounds and bright accents.
- **Surface Colors:** A hierarchy of deep navy blues (#0F172A and #1E293B) provides depth. Use the darker shade for the global background and the lighter shade for elevated glass cards.
- **Gradients:** Use linear gradients (45-degree angle) transitioning from Electric Indigo to Neon Cyan for hero sections and high-impact visual elements.

## Typography

The typography system balances futuristic character with extreme legibility.

- **Headlines (Sora):** A geometric sans-serif with a technical edge. Use for all major titles and section headers to establish the "high-tech" voice.
- **Body (Inter):** A utilitarian workhorse. Used for all long-form content and descriptions to ensure readability against dark, vibrant backgrounds.
- **Labels & Data (JetBrains Mono):** Introduced for small labels, tags, and technical metadata. The monospaced nature reinforces the engineering and data-driven focus of the portfolio.

## Layout & Spacing

This design system uses a **Fluid Grid** model based on an 8px base unit. 

- **Desktop:** 12-column grid with a 1280px max-width. Large 40px margins provide "breathing room" for dense data visualizations.
- **Tablet:** 8-column grid with 24px margins.
- **Mobile:** 4-column grid with 16px margins. 

Layouts should favor verticality and modularity. Use "Slot-based" architecture where data modules can be rearranged based on screen size. Large sections of whitespace are encouraged around hero elements to emphasize the minimalist, "clean" engineering aesthetic.

## Elevation & Depth

Depth is achieved through **Glassmorphism** and **Tonal Layering** rather than traditional shadows.

- **Base Layer:** The deepest background (#0F172A).
- **Surface Layer:** Translucent panels (#1E293B at 60% opacity) with a `backdrop-filter: blur(12px)`.
- **Borders:** 1px solid borders using a low-opacity white (10-15%) or a subtle gradient of the primary colors to define edges without adding visual weight.
- **Glow Effects:** Instead of shadows, use subtle "outer glows" for active elements. Apply a small `box-shadow` using the primary Neon Cyan at 20% opacity to simulate light emitting from the screen interface.

## Shapes

The shape language is **Rounded**, using a 0.5rem (8px) base radius. This strikes a balance between the "sharp" precision of engineering and the "friendly" approachability of modern AI interfaces.

- Small components (Buttons, Inputs): 8px radius.
- Large components (Cards, Containers): 16px radius (`rounded-lg`).
- Feature sections: Occasionally use 24px (`rounded-xl`) to soften the visual impact of large glass panels.

## Components

- **Buttons:** Primary buttons should use a solid Neon Cyan to Indigo gradient with white text. Secondary buttons use a "Ghost" style: 1px border with a subtle hover fill.
- **Glass Cards:** The signature component. Feature a 1px border, backdrop blur, and a very subtle inner glow on the top edge to simulate light hitting a glass pane.
- **Data Chips:** Use JetBrains Mono for the text. Use high-contrast background fills (Primary color at 10% opacity with 100% opacity text).
- **Inputs:** Dark backgrounds with subtle 1px borders. On focus, the border should glow Neon Cyan with a 4px outer blur.
- **Status Indicators:** Use small, pulsing circles for "Live" data or active AI models.
- **Charts & Graphs:** Use the Primary and Secondary colors exclusively for data lines, with a neutral gray for axes and grids to keep focus on the data itself.