---
name: CareerAI
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#444653'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#757684'
  outline-variant: '#c4c5d5'
  surface-tint: '#3755c3'
  primary: '#00288e'
  on-primary: '#ffffff'
  primary-container: '#1e40af'
  on-primary-container: '#a8b8ff'
  inverse-primary: '#b8c4ff'
  secondary: '#006a61'
  on-secondary: '#ffffff'
  secondary-container: '#86f2e4'
  on-secondary-container: '#006f66'
  tertiary: '#611e00'
  on-tertiary: '#ffffff'
  tertiary-container: '#872d00'
  on-tertiary-container: '#ffa583'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dde1ff'
  primary-fixed-dim: '#b8c4ff'
  on-primary-fixed: '#001453'
  on-primary-fixed-variant: '#173bab'
  secondary-fixed: '#89f5e7'
  secondary-fixed-dim: '#6bd8cb'
  on-secondary-fixed: '#00201d'
  on-secondary-fixed-variant: '#005049'
  tertiary-fixed: '#ffdbce'
  tertiary-fixed-dim: '#ffb59a'
  on-tertiary-fixed: '#380d00'
  on-tertiary-fixed-variant: '#802a00'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 14px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  sidebar-width: 260px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 32px
---

## Brand & Style
The design system is built on a foundation of **Modern Minimalism** tailored for a high-performance SaaS environment. It balances the authority of a professional career platform with the agility of generative AI. The interface should feel intelligent, dependable, and spacious, evoking a sense of clarity and focus for users navigating stressful career transitions. 

By utilizing heavy whitespace and a restricted color palette, the system directs attention toward AI-generated insights and user content. The aesthetic avoids unnecessary decoration, relying instead on precise alignment and high-quality typography to communicate value.

## Colors
The palette is dominated by **Deep Indigo (#1E40AF)** to establish trust and professional rigor. The primary background uses **Soft Neutral (#F8FAFC)** to reduce eye strain and differentiate from the stark white of document editors (resumes). 

**Vibrant Teal (#0D9488)** is reserved strictly for primary actions and AI-driven success states, providing a refreshing contrast to the corporate blue. For high-priority alerts or "live" interview indicators, a Coral/Rose accent may be used sparingly. Text utilizes a deep **Slate (#0F172A)** rather than pure black to maintain a sophisticated, modern feel while ensuring AAA accessibility.

## Typography
This design system utilizes **Inter** across all roles to leverage its high x-height and exceptional legibility in data-dense SaaS environments. 

Headlines use tighter letter spacing and heavier weights to create a strong visual anchor. Body text is optimized for long-form reading, essential for resume critiques and job descriptions. Labels use a semi-bold weight to ensure functional UI elements remain distinct from content. On mobile devices, headline sizes scale down to prevent awkward word-wrapping in narrow containers.

## Layout & Spacing
The system employs a **12-column fluid grid** for the main content area, paired with a **fixed sidebar navigation** of 260px. A strict 8px spacing scale (8, 16, 24, 32, 48, 64) ensures mathematical harmony across all components.

- **Desktop:** 32px outer margins, 24px gutters. The sidebar is persistent on the left.
- **Tablet:** Sidebar collapses into a hamburger menu or a slim icon bar (72px).
- **Mobile:** 16px outer margins. Content stacks vertically. 

The "generous whitespace" philosophy dictates that section padding should default to 48px or 64px to maintain the minimalist SaaS aesthetic.

## Elevation & Depth
Depth is communicated through **Ambient Shadows** and **Tonal Layering**. Surfaces follow a clear hierarchy:

1.  **Level 0 (Background):** Soft Neutral (#F8FAFC) - the canvas.
2.  **Level 1 (Cards/Sidebar):** Pure White (#FFFFFF) with a subtle 1px border (#E2E8F0) and a soft, diffused shadow (0px 4px 12px rgba(15, 23, 42, 0.05)).
3.  **Level 2 (Popovers/Modals):** Pure White (#FFFFFF) with a more pronounced shadow (0px 12px 24px rgba(15, 23, 42, 0.1)) to indicate focus.

Avoid heavy dark shadows; the goal is a "lifted paper" effect that feels light and accessible.

## Shapes
The shape language is defined as **Rounded**, utilizing a base radius of 8px (0.5rem) for smaller elements like buttons and inputs. Large containers and cards transition to 12px-16px (0.75rem-1rem) to create a soft, approachable professional atmosphere. 

Full pill shapes (rounded-full) are reserved exclusively for status tags (e.g., "In Review") and search bars to differentiate them from actionable buttons.

## Components

- **Buttons:** Primary buttons use the Deep Blue background with White text. Hover states should darken the blue slightly. Secondary buttons use the Teal accent for growth-related actions (e.g., "Upgrade" or "Generate").
- **Cards:** White background, 16px corner radius, 24px internal padding. Use a 1px Slate-200 border to define edges on the off-white background.
- **Input Fields:** 8px radius, Slate-200 border, 12px vertical padding. Focus states use a 2px Deep Blue ring with a subtle offset.
- **Chips/Badges:** Pill-shaped with low-saturation backgrounds (e.g., light blue background with dark blue text) for skill tags or job categories.
- **Sidebar:** Fixed 260px. Uses a slightly darker neutral tint (#F1F5F9) or white with a right-hand border. Active states are indicated by a 4px vertical primary color bar on the left edge of the nav item.
- **AI Feedback Tooltips:** Use the Teal accent as a subtle glow or border highlight to signify that content was generated or improved by CareerAI.